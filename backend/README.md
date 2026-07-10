# LaunchSift Backend (Planned)

The backend is not implemented in this phase. This directory contains configuration scaffolding for the future service.

## Planned stack

| Component | Technology |
|---|---|
| Runtime | Python 3.12 |
| API | FastAPI + Pydantic |
| ORM | SQLAlchemy + Alembic |
| Database | PostgreSQL via Supabase |
| Auth | Supabase Auth + Realtime |
| Scanner worker | Railway (separate process) |
| Notifications | Telegram Bot API |
| Optional NLP | Groq (text classification, summaries) |

## Directory structure (planned)

```
backend/
  app/
    main.py
    routes/
    models/
    services/
    scanner/
  alembic/
  private/
    initial-wallets.json   # gitignored seed file
  .env.example
  README.md
```

## Environment

Copy `.env.example` and fill in placeholder values. Never commit real secrets.

## Private wallet seed

See `docs/PRIVATE_WALLET_SEEDING.md`. The seed file at `private/initial-wallets.json` contains six unverified candidate addresses supplied by the team. The backend loads these on first startup; additional wallets are added via authenticated import without code changes.

## API contract

Full route definitions, request/response types, and error formats are documented in `docs/BACKEND_CONTRACT.md`.

## Frontend connection

Set `BACKEND_API_URL` in the frontend `.env` and replace `lib/mock/*` service functions with fetch calls to the FastAPI backend.
