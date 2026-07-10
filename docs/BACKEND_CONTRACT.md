# Backend Contract

API contract for connecting the LaunchSift frontend to the future FastAPI backend.

## Authentication

- Supabase Auth (JWT bearer token)
- All `/api/*` routes require authentication except health check
- Frontend sends `Authorization: Bearer <token>`

## Error format

```json
{
  "code": "VALIDATION_ERROR",
  "message": "Human-readable description",
  "details": { "field": "reason" }
}
```

HTTP status codes: 400 validation, 401 unauthorized, 404 not found, 429 rate limit, 500 server error.

## Pagination

```json
{
  "items": [],
  "total": 100,
  "page": 1,
  "pageSize": 20,
  "hasMore": true
}
```

Query params: `page`, `pageSize`, `sortBy`, `sortDir`.

---

## Routes

### `GET /api/health`

Returns `{ "status": "ok", "scanner": "running" | "idle" | "paused" }`.

### `GET /api/scanner/status`

```typescript
{
  mode: "demo" | "live";
  status: "idle" | "scanning" | "paused";
  lastUpdate: string; // ISO
  tokensObserved: number;
}
```

### `GET /api/tokens`

Query: `search`, `riskMin`, `riskMax`, `momentumMin`, `momentumMax`, `ageMax`, `alertOnly`, `sortBy`, `sortDir`, `page`, `pageSize`.

Response: `Paginated<TokenSummary>` — see `lib/contracts/token.ts`.

### `GET /api/tokens/:address`

Response: `TokenDetails` or 404.

### `GET /api/wallets/tracked`

Response: `TrackedWallet[]`.

### `POST /api/wallets/candidates/preview`

Body: `{ "addresses": string[] }`

Response: `WalletImportPreview`.

### `POST /api/wallets/candidates`

Body: `WalletImportRequest` — `{ addresses, label?, privateNote? }`.

Response: `{ "imported": number, "skipped": number }`.

Each imported wallet starts as `status: "unverified"`, `trackingSource: "manual"`.

### `PATCH /api/wallets/candidates/:address`

Body: `{ "label"?, "privateNote"?, "isPaused"? }`.

### `DELETE /api/wallets/candidates/:address`

Removes candidate from observation queue.

### `GET /api/alerts`

Query: `types[]`, `search`, `page`, `pageSize`.

Response: `Paginated<Alert>`.

### `GET /api/settings`

Response: `UserSettings`.

### `PATCH /api/settings`

Body: partial `UserSettings`. Response: full updated settings.

---

## Score meanings

| Score | Range | Meaning |
|---|---|---|
| Risk | 0–100 | 0 = fewer warnings, 100 = extremely high detected risk |
| Momentum | 0–100 | 0 = little activity, 100 = unusually strong early activity |
| Data Confidence | 0–100 | How complete the data sources were at calculation time |

Each score includes `reasons: ScoreReason[]` with category, severity, title, description, and source status.

## Realtime events (Supabase)

| Event | Payload |
|---|---|
| `token.detected` | `{ address, name, symbol }` |
| `token.scored` | `{ address, riskScore, momentumScore, confidence }` |
| `alert.sent` | `{ alertId, tokenAddress }` |
| `wallet.activity` | `{ walletAddress, tokenAddress, action }` |

## Missing data behavior

When a source is unavailable, `sourceStatus: "missing"` on the relevant `ScoreReason`. Data confidence decreases. Frontend shows missing-data warnings on token details.

## Candidate wallet validation

- Solana base58, 32–44 characters
- Duplicate detection against existing candidates and tracked wallets
- Invalid addresses rejected with field-level errors

## Private seed loading

The backend loads `backend/private/initial-wallets.json` (gitignored) or `INITIAL_TRACKED_WALLETS` env var at startup. These addresses are never exposed via unauthenticated API routes or included in frontend bundles.
