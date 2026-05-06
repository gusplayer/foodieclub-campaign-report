# foodieclub-campaign-report

Single-page dashboard reporting on FoodieClub's pilot Reddit campaign across
California subreddits. Linear/Vercel-inspired aesthetic in Inter + JetBrains
Mono, ported from a Claude Design HTML prototype to a Vite + React + Tailwind
project.

## Stack

- Vite 5 · React 18
- Tailwind 3 with CSS-variable design tokens
- `lucide-react` for icons

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production bundle in /dist
npm run preview  # serve the built bundle
```

## Project layout

```
src/
  App.jsx                       page composition
  main.jsx                      React entry
  styles/index.css              Tailwind + design tokens (--ink, --pos, …)
  data/report.js                BEFORE / AFTER / POSTS / OBJECTIONS fixtures
  components/
    Delta.jsx                   ↑/↓ delta chip
    StatCard.jsx                summary card shell
    SentimentBar.jsx            segmented positive/neutral/negative bar
  sections/
    Header.jsx                  title + on-track pill
    Summary.jsx                 three top stat cards
    SentimentComparison.jsx     before vs week-1 sentiment
    CampaignActivity.jsx        posts table
    Objections.jsx              top objections list
    WhatsNext.jsx               weeks 2–4 plan
    Footer.jsx                  report footer
```

## Design source

Recreated pixel-perfectly from the `Campaign Report.html` Claude Design
handoff. Numbers, copy, and palette are preserved as-is — adjust
`src/data/report.js` to drive the dashboard from real data.
