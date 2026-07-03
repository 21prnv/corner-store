# Corner Store

A minimal demo online store built with Next.js (App Router) and Tailwind CSS.
No backend, no database, no login — all state lives in memory.

## Features

- **Home** — grid of 4 products with placeholder images and "Add to Cart" buttons.
- **Cart** — lists added items with a live item count in the header, plus "Checkout".
- **Checkout** — a 3-step, one-screen-at-a-time flow: Shipping → Payment → Review.
- **Order Confirmed** — success page with a fake order number.

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Deploy

Push to a Git repo and import it into Vercel — it deploys with zero configuration.
