import { parseProgress, type Progress } from './lib/progress'

export const STORAGE_KEY = 'drillcards.v1'

export function load(): Progress {
  try {
    return parseProgress(localStorage.getItem(STORAGE_KEY))
  } catch {
    return {}
  }
}

export function save(progress: Progress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
  } catch {
    // Blocked or full storage: the session carries on in memory.
  }
}
