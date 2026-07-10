# Private Wallet Seeding

## Candidate vs tracked wallet

| Term | Meaning |
|---|---|
| **Candidate Wallet** | Manually supplied address with insufficient evidence for rating |
| **Tracked Wallet** | Wallet with enough historical activity to be evaluated |

Manually supplied wallets remain **unverified** until the backend collects enough observation history. Importing an address does not verify it, mark it profitable, or label it a "smart wallet."

## Private seed file

Initial team-supplied addresses live at:

```
backend/private/initial-wallets.json
```

This directory is listed in `.gitignore` and must **never** be committed or imported into frontend code.

## Backend loading (planned)

On startup, the FastAPI backend will:

1. Read `backend/private/initial-wallets.json` if present
2. Fall back to `INITIAL_TRACKED_WALLETS` env var (comma-separated)
3. Insert each address as a candidate with `trackingSource: "manual"`, `status: "unverified"`

Additional wallets can be added later through:

- Authenticated dashboard import UI
- Admin API (`POST /api/wallets/candidates`)

No source code edits required for new candidates.

## Why Demo Mode hides real addresses

Public landing pages and unauthenticated demo bundles must not contain real wallet addresses. Demo Mode uses fictional `DemoWallet…` prefixes only. The six supplied addresses exist solely in the gitignored seed file for future backend initialization.

## Frontend import (post-auth)

The dashboard import interface (`components/dashboard/candidate-wallet-import.tsx`):

- Validates Solana base58 format
- Detects duplicates
- Shows preview before import
- Is **disabled in Demo Mode**
- Displays clear messaging that import ≠ verification
