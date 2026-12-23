# drillcards

Spaced-repetition interview drill cards for SWE and AI-LLM roles, offline.

Status: **0.1.0**. One built-in deck of 24 cards. Deck import is not built yet.

## Use it

Read the question, press Space or "Show answer", then grade yourself: `1` Again, `2`
Good, `3` Easy. SM-2 picks the day each card comes back. Progress stays in this browser
under the `localStorage` key `drillcards.v1`; delete that key to start over.

## Run it

Requires Node 22 and npm.

```bash
npm ci
npm run dev        # http://localhost:5173
npm run build      # production build into dist/
npm run preview    # serve dist/ on http://localhost:4173
```

Verification (one command, same as CI):

```bash
npm run verify     # typecheck, lint, build, test
```

## Changelog

- 0.1.0: first drill. Flip and grade 24 built-in cards by button or keyboard, SM-2
  scheduling, progress saved in `localStorage`.
- 0.0.1: repository scaffold (Vite, React 19, TypeScript, Vitest, ESLint, `verify`
  gate, offline and palette guardrail tests).
