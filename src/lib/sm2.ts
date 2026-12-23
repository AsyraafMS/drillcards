export interface ReviewState {
  ease: number
  intervalDays: number
  reps: number
}

export type Grade = 1 | 4 | 5

export const MIN_EASE = 1.3

const round2 = (n: number) => Math.round(n * 100) / 100

export function schedule(prev: ReviewState, grade: Grade): ReviewState & { dueInDays: number } {
  const miss = 5 - grade
  const ease = Math.max(MIN_EASE, round2(prev.ease + (0.1 - miss * (0.08 + miss * 0.02))))
  if (grade < 3) return { ease, intervalDays: 1, reps: 0, dueInDays: 1 }

  const reps = prev.reps + 1
  const intervalDays = reps === 1 ? 1 : reps === 2 ? 6 : Math.round(prev.intervalDays * ease)
  return { ease, intervalDays, reps, dueInDays: intervalDays }
}

export function addDays(day: string, n: number): string {
  const [y, m, d] = day.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10)
}
