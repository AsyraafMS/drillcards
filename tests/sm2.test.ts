import { describe, expect, it } from 'vitest'
import { addDays, schedule, type Grade } from '../src/lib/sm2'

describe('schedule', () => {
  const cases: [string, [number, number, number], Grade, [number, number, number, number]][] = [
    ['first easy review', [2.5, 0, 0], 5, [2.6, 1, 1, 1]],
    ['second review jumps to six days', [2.6, 1, 1], 4, [2.6, 6, 2, 6]],
    ['third review multiplies by ease', [2.6, 6, 2], 4, [2.6, 16, 3, 16]],
    ['again resets reps and drops ease', [2.5, 10, 5], 1, [1.96, 1, 0, 1]],
    ['good leaves ease unchanged', [2.5, 1, 1], 4, [2.5, 6, 2, 6]],
    ['ease never falls below 1.3', [1.3, 10, 5], 1, [1.3, 1, 0, 1]],
  ]

  it.each(cases)('%s', (_name, [ease, intervalDays, reps], grade, want) => {
    expect(schedule({ ease, intervalDays, reps }, grade)).toEqual({
      ease: want[0],
      intervalDays: want[1],
      reps: want[2],
      dueInDays: want[3],
    })
  })
})

describe('addDays', () => {
  it('stays inside a month', () => {
    expect(addDays('2026-12-23', 6)).toBe('2026-12-29')
  })

  it('crosses a year boundary', () => {
    expect(addDays('2026-12-30', 3)).toBe('2027-01-02')
  })
})
