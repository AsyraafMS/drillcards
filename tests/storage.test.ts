import { afterEach, describe, expect, it, vi } from 'vitest'
import { load, save } from '../src/storage'

const PROGRESS = { a: { ease: 2.5, intervalDays: 6, reps: 2, due: '2026-12-29' } }

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('storage', () => {
  it('saves under drillcards.v1 and loads it back', () => {
    const items = new Map<string, string>()
    vi.stubGlobal('localStorage', {
      getItem: (key: string) => items.get(key) ?? null,
      setItem: (key: string, value: string) => items.set(key, value),
    })
    save(PROGRESS)
    expect([...items.keys()]).toEqual(['drillcards.v1'])
    expect(load()).toEqual(PROGRESS)
  })

  it('does not throw when storage is blocked or full', () => {
    const refuse = () => {
      throw new Error('refused')
    }
    vi.stubGlobal('localStorage', { getItem: refuse, setItem: refuse })
    expect(load()).toEqual({})
    expect(() => save(PROGRESS)).not.toThrow()
  })
})
