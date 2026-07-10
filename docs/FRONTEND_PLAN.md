# LaunchSift Frontend Implementation Plan

## Phase 1 — Foundation (complete)
- Next.js 16 App Router, React 19, TypeScript strict, Tailwind CSS 4, pnpm
- Design tokens in `globals.css`, fonts via `next/font`
- Zod contracts in `lib/contracts/`, mock services in `lib/mock/`
- Demo data in `data/` (fictional addresses only)
- Private seed wallets in gitignored `backend/private/initial-wallets.json`

## Phase 2 — Landing Page
- Fixed R3F scanner scene driven by Motion `useScroll` → Zustand scene store
- Hero, sticky process, signal carousel (Embla + drag rail), dashboard preview, CTA/footer
- Custom cursor (fine pointer only), reduced-motion fallbacks

## Phase 3 — Dashboard
- Collapsible sidebar, header, mobile bottom nav
- Overview, token feed (TanStack Table + URL filters), token details, wallets, alerts, settings
- Candidate-wallet import UI (disabled in Demo Mode)
- Settings persisted to localStorage

## Phase 4 — Quality
- Vitest unit tests, Playwright e2e
- Accessibility: landmarks, focus, skip link, chart summaries
- Lazy-loaded 3D and charts, DPR caps, pause when hidden

## Backend handoff
- Replace `lib/mock/*` with API client matching `docs/BACKEND_CONTRACT.md`
- Auth via Supabase; candidate wallets never exposed pre-auth
