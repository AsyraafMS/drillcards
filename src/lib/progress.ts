import type { Card } from './deck'
import { addDays, MIN_EASE, schedule, type Grade, type ReviewState } from './sm2'

export type CardProgress = ReviewState & { due: string }
export type Progress = Record<string, CardProgress>

const NEW_CARD: ReviewState = { ease: 2.5, intervalDays: 0, reps: 0 }
const MAX_EASE = 10
const MAX_INTERVAL_DAYS = 36500

const isIntBetween = (v: unknown, min: number, max: number) =>
  Number.isInteger(v) && (v as number) >= min && (v as number) <= max

const isDay = (v: unknown) =>
  typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && addDays(v, 0) === v

function isCardProgress(v: unknown): v is CardProgress {
  if (typeof v !== 'object' || v === null) return false
  const { ease, intervalDays, reps, due } = v as Record<string, unknown>
  return (
    typeof ease === 'number' &&
    ease >= MIN_EASE &&
    ease <= MAX_EASE &&
    isIntBetween(intervalDays, 0, MAX_INTERVAL_DAYS) &&
    isIntBetween(reps, 0, Number.MAX_SAFE_INTEGER) &&
    isDay(due)
  )
}

export function parseProgress(raw: string | null): Progress {
  if (raw === null) return {}
  let data: unknown
  try {
    data = JSON.parse(raw)
  } catch {
    return {}
  }
  if (typeof data !== 'object' || data === null || Array.isArray(data)) return {}
  return Object.fromEntries(
    Object.entries(data).filter((entry): entry is [string, CardProgress] => isCardProgress(entry[1])),
  )
}

export function dueCards(deck: Card[], progress: Progress, today: string): Card[] {
  return deck.filter(({ id }) => !progress[id] || progress[id].due <= today)
}

export function gradeCard(progress: Progress, id: string, grade: Grade, today: string): Progress {
  const { dueInDays, ...state } = schedule(progress[id] ?? NEW_CARD, grade)
  return { ...progress, [id]: { ...state, due: addDays(today, dueInDays) } }
}

export function nextDue(deck: Card[], progress: Progress): string | null {
  const days = deck.flatMap(({ id }) => progress[id]?.due ?? [])
  return days.sort()[0] ?? null
}
