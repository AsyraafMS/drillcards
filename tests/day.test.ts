import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { formatDay, localDay } from '../src/lib/day'

describe('localDay', () => {
  const original = process.env.TZ

  beforeEach(() => {
    process.env.TZ = 'Asia/Singapore'
  })

  afterEach(() => {
    if (original === undefined) delete process.env.TZ
    else process.env.TZ = original
  })

  it('uses the local calendar day, not the UTC one', () => {
    expect(localDay(new Date('2026-12-28T16:30:00Z'))).toBe('2026-12-29')
  })

  it('does not roll over before local midnight', () => {
    expect(localDay(new Date('2026-12-28T15:59:59Z'))).toBe('2026-12-28')
  })

  it('zero-pads month and day', () => {
    expect(localDay(new Date(2027, 0, 2, 12))).toBe('2027-01-02')
  })
})

describe('formatDay', () => {
  it.each([
    ['2026-12-29', '29 Dec 2026'],
    ['2027-01-02', '2 Jan 2027'],
  ])('%s -> %s', (day, want) => {
    expect(formatDay(day)).toBe(want)
  })
})
