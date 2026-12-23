import { describe, expect, it } from 'vitest'
import { DECK } from '../src/lib/deck'

const TAGS = ['js', 'ts', 'algo', 'system', 'llm', 'rag']

describe('DECK', () => {
  it('has at least 24 cards with unique ids', () => {
    expect(DECK.length).toBeGreaterThanOrEqual(24)
    expect(new Set(DECK.map((c) => c.id)).size).toBe(DECK.length)
  })

  it.each(DECK)('$id has a question, an answer and an allowed tag', ({ q, a, tag }) => {
    expect(q.trim()).not.toBe('')
    expect(a.trim()).not.toBe('')
    expect(TAGS).toContain(tag)
  })

  it.each(TAGS)('has at least 4 %s cards', (tag) => {
    expect(DECK.filter((c) => c.tag === tag).length).toBeGreaterThanOrEqual(4)
  })
})
