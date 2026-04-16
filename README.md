# Cartera — Market Tracker & Portfolio Analyzer

Self-hosted personal web app for market tracking and portfolio analysis.

## Tech stack

- Next.js 15 (App Router) + TypeScript
- TailwindCSS + shadcn-style UI components
- tRPC for type-safe API layer
- Prisma ORM + PostgreSQL
- TradingView Lightweight Charts
- Yahoo Finance fallback + Twelve Data real-time quotes
- Nodemailer (email) + Telegram bot notifications
- Docker Compose deployment

## Features included

- Dashboard with portfolio value, daily P&L, allocation snapshot, and market summary
- Market Explorer with searchable universe and interactive chart component
- Portfolio Management with CSV/XLSX import endpoint and downloadable template
- Portfolio Analysis metrics (return/risk overview)
- Alerts test endpoint for email + Telegram
- Settings page for required environment configuration

## Project structure

- `app/(dashboard)`
- `app/market`
- `app/portfolio`
- `app/analysis`
- `app/alerts`
- `app/settings`
- `components/ui`, `components/shared`
- `server/routers`
- `prisma/schema.prisma`

## Environment setup

1. Copy env file:

```bash
cp .env.example .env
```

2. Update your values in `.env`.

## Local development

```bash
npm install
npx prisma generate
npm run dev
```

Open `http://localhost:3000`.

## Portfolio template

- Download template: `GET /api/portfolio/template`
- Upload positions: `POST /api/portfolio/import` with multipart `file` (`.csv` or `.xlsx`)
- Required columns: `ticker,buy_date,quantity,buy_price,currency` and optional `broker`

## Market quote endpoint

- `GET /api/market/quote?symbol=AAPL`
- Uses Twelve Data if `TWELVE_DATA_API_KEY` is configured, otherwise Yahoo Finance fallback.

## Notification test endpoint

- `POST /api/alerts/test`
- Sends test email + Telegram message using configured env vars.

## Docker deployment

```bash
docker compose up --build
```

App: `http://localhost:3000`
PostgreSQL: `localhost:5432`
