# Week 9 Day 2 — Loading, Error & Empty State Patterns

A React + Vite mini-shop that demonstrates the seven data-view states, skeletons,
delayed loading indicators, refreshing with previous data, recoverable errors,
Error Boundaries, Suspense, empty states, offline handling, and accessibility.

## Setup

```bash
npm install
npm run dev
```

## API

Uses DummyJSON: `https://dummyjson.com/products`.

## Main demonstrations

- Product grid and details skeletons
- Delayed spinner to avoid flashes on fast requests
- Existing products remain visible during refresh
- Error messages with retry actions
- App-level and widget-level Error Boundaries
- Lazy-loaded product details and reviews with Suspense
- First-use, no-results, and completed empty states
- Offline banner and accessible live status announcements

See `STATES.md` for the classwork screenshot checklist.
