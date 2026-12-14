# Fraud Chek

A React version of the Fraud Chek design: a tool for operations analysts to review payments the AI has held as risky. It uses the NokGridCore design system (`@nokgridcore/ui`). All numbers are sample data and nothing talks to a real service.

## Run it

You need Node.js 20 or newer.

```bash
npm install
npm run dev
```

Then open the address it prints (usually http://localhost:5173).

Other commands:

- `npm run build`: type-check and build a static site into `dist/`
- `npm run preview`: serve the built site locally

## Screens

The app uses hash routes, so any screen or state can be opened by its link.

| Screen | Route |
| --- | --- |
| Case review (entry screen, the queue) | `#/cases` |
| Payment review | `#/review` |
| Fraud patterns | `#/patterns` |
| Chekr (the AI agent) | `#/chekr` |
| Reports | `#/reports` |
| Every screen and state, as a list | `#/states` |

The payment review screen takes the same settings as the design canvas, as query parameters:

- `scenario`: `Live case`, `Loading`, `Read-only (another analyst)`, `Stale evidence`, `Confidence unavailable`, `Missing evidence`, `Override not permitted`, `Resolved`
- `start`: a step in the decision flow, such as `accept-confirm`, `override-invalid`, `pending`, `released`, `failed`, `unknown`, `referred`
- `releaseOutcome`: `Succeeds`, `Fails`, `Status unknown`

For example: `#/review?scenario=Stale%20evidence&start=accept-choose`.

Case review also takes `state`: `Loading`, `No cases`, `Couldn’t load`.

The "Dark mode" button at the bottom right switches the theme. It and "Screen states" are prototype tools, not part of the product.

## How the code is organised

```
src/
  App.tsx            routes, theme switch, prototype tools
  States.tsx         list of every screen and state
  nokgrid.ts         the NokGridCore components the screens use
  lib/sx.ts          turns CSS strings into React style objects
  screens/           one file per screen
    CaseReview.tsx
    Review.tsx
    FraudPatterns.tsx
    Chekr.tsx
    Reports.tsx
  styles/
    app.css          shared styles: bridges, filter panel, metric rows, chart cards
    shell.css        styles for the prototype tools only
```

Each screen file has three parts:

1. Its own CSS, rendered in a `<style>` tag while the screen is on the page.
2. A logic class with the state and the `renderVals()` method, which works out everything the screen shows.
3. The component, whose `render()` lays out the markup from those values.

## Things to know

- The screens were generated from the design canvas, so the logic matches the prototype exactly. The screen files start with `// @ts-nocheck` because that logic was written as plain JavaScript. The app shell (`App.tsx`, `States.tsx`, `lib/`) is fully typed. A good first refactor is typing the screens one at a time and splitting the shared filter panel (`fpPanel`) into its own component.
- Rules from the product spec are built in. A payment is already held. "Accept AI recommendation" keeps it held and refers it for investigation. Override and release needs a reason code and a 10 to 2,000 character note, plus an explicit confirmation. The recorded decision is shown separately from release confirmation. Confidence shows as "Unavailable", never 0%.
- A fraud pattern type needs four details before Chekr uses it: what it looks like, what it means, why it needs to be flagged, and its risk severity (a level plus the reason for it). Without all four it stays a draft.
- Fonts (Plus Jakarta Sans and Roboto) load from Google Fonts in `index.html`.
- The bundle is one chunk of about 615 KB (156 KB gzipped). Splitting screens with `React.lazy` would make it smaller.
