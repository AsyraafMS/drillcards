import { describe, expect, it } from 'vitest'
import type { Card } from '../src/lib/deck'
import { dueCards, gradeCard, nextDue, parseProgress, type Progress } from '../src/lib/progress'

const card = (id: string): Card => ({ id, q: `${id}?`, a: `${id}.`, tag: 'js' })
const DECK = [card('a'), card('b'), card('c')]
const TODAY = '2026-12-23'
const saved = (due: string) => ({ ease: 2.5, intervalDays: 6, reps: 2, due })

describe('parseProgress', () => {
  it('round-trips saved progress', () => {
    const progress = { a: saved('2026-12-29') }
    expect(parseProgress(JSON.stringify(progress))).toEqual(progress)
  })

  it.each([
    ['nothing stored', null],
    ['corrupt JSON', '{"a":'],
    ['null', 'null'],
    ['a string', '"a"'],
    ['an array', JSON.stringify([saved(TODAY)])],
  ])('returns empty progress for %s', (_name, raw) => {
    expect(parseProgress(raw)).toEqual({})
  })

  it.each([
    ['null entry', null],
    ['missing field', { ease: 2.5, intervalDays: 6, due: TODAY }],
    ['string ease', { ...saved(TODAY), ease: '2.5' }],
    ['ease below the floor', { ...saved(TODAY), ease: 1 }],
    ['negative interval', { ...saved(TODAY), intervalDays: -1 }],
    ['interval too large to be a date', { ...saved(TODAY), intervalDays: 1e300 }],
    ['fractional reps', { ...saved(TODAY), reps: 1.5 }],
    ['due that is not a day', saved('tomorrow')],
    ['due that is not on the calendar', saved('2026-02-30')],
  ])('drops a malformed entry but keeps the good one beside it: %s', (_name, bad) => {
    const good = saved('2026-12-29')
    expect(parseProgress(JSON.stringify({ bad, good }))).toEqual({ good })
  })
})

describe('dueCards', () => {
  it('returns new, overdue and due-today cards in deck order', () => {
    const progress = { c: saved('2026-12-01'), b: saved(TODAY) }
    expect(dueCards(DECK, progress, TODAY).map((c) => c.id)).toEqual(['a', 'b', 'c'])
  })

  it('leaves out a card due tomorrow', () => {
    const progress = { b: saved('2026-12-24') }
    expect(dueCards(DECK, progress, TODAY).map((c) => c.id)).toEqual(['a', 'c'])
  })
})

describe('gradeCard', () => {
  it('starts a new card from the default state', () => {
    expect(gradeCard({}, 'a', 5, TODAY)).toEqual({
      a: { ease: 2.6, intervalDays: 1, reps: 1, due: '2026-12-24' },
    })
  })

  it('schedules from saved state, leaves other cards alone and does not mutate its input', () => {
    const before: Progress = {
      a: { ease: 2.5, intervalDays: 1, reps: 1, due: TODAY },
      b: saved('2026-12-25'),
    }
    const snapshot = structuredClone(before)
    expect(gradeCard(before, 'a', 4, TODAY)).toEqual({
      a: { ease: 2.5, intervalDays: 6, reps: 2, due: '2026-12-29' },
      b: saved('2026-12-25'),
    })
    expect(before).toEqual(snapshot)
  })
})

describe('nextDue', () => {
  it('returns the earliest due day among deck cards', () => {
    const progress = { a: saved('2027-01-02'), b: saved('2026-12-29') }
    expect(nextDue(DECK, progress)).toBe('2026-12-29')
  })

  it('ignores progress for cards no longer in the deck', () => {
    const progress = { a: saved('2027-01-02'), removed: saved('2026-12-24') }
    expect(nextDue(DECK, progress)).toBe('2027-01-02')
  })

  it('returns null when no deck card has saved state', () => {
    expect(nextDue(DECK, {})).toBeNull()
  })
})
