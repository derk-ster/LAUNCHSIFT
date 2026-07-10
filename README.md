# LaunchSift

**New launches, filtered.**

LaunchSift is a private, read-only Solana meme-coin research dashboard. It separates early momentum from obvious risk using independent Risk and Momentum scores, backed by transparent reasoning and data confidence indicators.

This is **not** a trading bot, wallet, or exchange. It does not connect wallets, hold funds, or execute transactions.

## Technology stack

- **Frontend:** Next.js 16, React 19, TypeScript, Tailwind CSS 4, shadcn/ui, Motion, React Three Fiber, Embla Carousel, TanStack Table, Recharts, Zustand, Zod
- **Testing:** Vitest, Playwright
- **Planned backend:** Python 3.12, FastAPI, PostgreSQL (Supabase), Railway workers — see `backend/README.md`

## Installation

```bash
pnpm install
```

## Development

```bash
pnpm dev          # Start dev server at http://localhost:3000
pnpm lint         # ESLint
pnpm typecheck    # TypeScript
pnpm test         # Vitest unit tests
pnpm test:e2e     # Playwright e2e (starts dev server)
pnpm build        # Production build
```

## Demo Mode

The frontend runs in **Demo Mode** by default when no environment variables are set. All blockchain, social, and notification data is mocked.

- Demo data uses fictional `DemoMint…` and `DemoWallet…` addresses only
- Candidate wallet import is disabled until authentication and backend are connected
- Settings persist to `localStorage` in the browser only

Set `NEXT_PUBLIC_DEMO_MODE=false` and configure Supabase/backend URLs when ready for live data.

## Environment variables

Copy `.env.example`:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
NEXT_PUBLIC_DEMO_MODE=true
BACKEND_API_URL=
```

The app runs without any variables — Demo Mode activates automatically.

## Deployment (Vercel)

1. Connect the repository to Vercel
2. Set environment variables in the Vercel dashboard
3. Deploy — Next.js App Router is configured for Vercel by default

## Backend connection

Replace mock services in `lib/mock/` with API calls matching `docs/BACKEND_CONTRACT.md`:

| Mock service | Future replacement |
|---|---|
| `lib/mock/token-service.ts` | `GET /api/tokens`, `GET /api/tokens/:address` |
| `lib/mock/wallet-service.ts` | `GET/POST /api/wallets/candidates` |
| `lib/mock/alert-service.ts` | `GET /api/alerts` |
| `lib/mock/settings-service.ts` | `GET/PATCH /api/settings` |

## Candidate wallet imports

After authentication, manually supplied Solana addresses can be imported as **candidate wallets** — unverified observation targets. Importing a wallet does not verify it or grant a "smart wallet" label. Enough historical evidence must accumulate first.

See `docs/PRIVATE_WALLET_SEEDING.md` for the private seed file used by the future backend.

## Documentation

- `docs/FRONTEND_PLAN.md` — implementation plan
- `docs/DESIGN_SYSTEM.md` — colors, typography, motion
- `docs/BACKEND_CONTRACT.md` — API contract
- `docs/PRIVATE_WALLET_SEEDING.md` — candidate wallet seeding

## Risk notice

LaunchSift provides research data and does not guarantee safety, price growth, or financial results.
