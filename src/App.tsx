import { useEffect, useRef, useState } from 'react'
import { formatDay, localDay } from './lib/day'
import { DECK } from './lib/deck'
import { dueCards, gradeCard, nextDue } from './lib/progress'
import type { Grade } from './lib/sm2'
import { load, save, STORAGE_KEY } from './storage'

const GRADES: { label: string; key: string; grade: Grade }[] = [
  { label: 'Again', key: '1', grade: 1 },
  { label: 'Good', key: '2', grade: 4 },
  { label: 'Easy', key: '3', grade: 5 },
]

export function App() {
  const [progress, setProgress] = useState(load)
  const [today, setToday] = useState(() => localDay(new Date()))
  const [flippedId, setFlippedId] = useState<string | null>(null)
  const cardArea = useRef<HTMLElement>(null)

  const due = dueCards(DECK, progress, today)
  const card = due.at(0)
  const flipped = card !== undefined && flippedId === card.id
  const next = nextDue(DECK, progress)

  function flip() {
    if (!card) return
    setFlippedId(card.id)
    cardArea.current?.focus()
  }

  function grade(value: Grade) {
    if (!card) return
    const day = localDay(new Date())
    const updated = gradeCard(progress, card.id, value, day)
    save(updated)
    setProgress(updated)
    setToday(day)
    setFlippedId(null)
    cardArea.current?.focus()
  }

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      if (!flipped) {
        if (e.key !== ' ' || !card) return
        e.preventDefault()
        flip()
        return
      }
      const match = GRADES.find(({ key }) => key === e.key)
      if (match) grade(match.grade)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  })

  useEffect(() => {
    const onVisibilityChange = () => setToday(localDay(new Date()))
    const onStorage = (e: StorageEvent) => {
      if (e.key !== STORAGE_KEY && e.key !== null) return
      setProgress(load())
      setFlippedId(null)
    }
    document.addEventListener('visibilitychange', onVisibilityChange)
    window.addEventListener('storage', onStorage)
    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange)
      window.removeEventListener('storage', onStorage)
    }
  }, [])

  return (
    <main className="shell">
      <header className="top">
        <h1>Drill</h1>
        <span className="count">{due.length} due</span>
      </header>

      <section className="card" ref={cardArea} tabIndex={-1} aria-live="polite">
        {card ? (
          <>
            <span className="tag">{card.tag}</span>
            <p className="question">{card.q}</p>
            <div>{flipped && <p className="answer">{card.a}</p>}</div>
          </>
        ) : (
          <div className="done">
            <p className="done-title">All done for today.</p>
            {next && <p className="done-next">Next due: {formatDay(next)}</p>}
          </div>
        )}
      </section>

      {card && !flipped && (
        <button className="btn primary" onClick={flip}>
          Show answer
        </button>
      )}
      {flipped && (
        <div className="grades">
          {GRADES.map(({ label, grade: value }) => (
            <button key={label} className={`btn ${label.toLowerCase()}`} onClick={() => grade(value)}>
              {label}
            </button>
          ))}
        </div>
      )}

      <footer className="hint">Space flips · 1 2 3 grades</footer>
    </main>
  )
}
