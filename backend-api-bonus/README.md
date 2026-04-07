# Workflow Platform Backend (Bonus Edition)

This version keeps the same API contract used  while adding the remaining backend-side bonus items .

## Added bonus items

- SQLite persistence for users, sessions, executions, execution history, and audit logs
- Session / token expiration handling with server-side session validation
- Jest + Supertest integration tests
- Persistent backend audit logs

## What stays compatible

These existing routes and payload shapes are preserved:

- `POST /auth/login`
- `POST /executions`
- `GET /executions`
- `GET /executions/:id`
- `POST /executions/:id/retry`
- `POST /executions/:id/cancel`
- `POST /internal/executions/:id/status`

The backend still dispatches to Node-RED using:

- `POST {NODERED_BASE_URL}{NODERED_PROCESS_PATH}`
- header: `x-internal-api-key`
- callback: `/internal/executions/:id/status`

So your current frontend and Node-RED flow can continue to work unchanged.

## Demo users

These users are automatically seeded into the SQLite database:

- `admin / admin123`
- `user / user123`

## Run locally

```bash
npm install
cp .env.example .env
npm run dev
```

On Windows PowerShell:

```powershell
npm install
Copy-Item .env.example .env
npm run dev
```

## Health check

```txt
GET http://localhost:4000/health
```

## Session handling

Login now returns the same token plus extra session metadata:

```json
{
  "message": "Login successful",
  "data": {
    "token": "....",
    "expiresIn": "8h",
    "expiresAt": "2026-04-06T18:00:00.000Z",
    "user": {
      "id": "admin-1",
      "username": "admin",
      "role": "Admin"
    }
  }
}
```

Expired or revoked sessions return `401` with a clear message.

## Database

A SQLite file is created at the path defined by `DATABASE_PATH`.

Default:
```txt
./data/workflow-platform.db
```

Tables:
- `users`
- `sessions`
- `executions`
- `execution_events`
- `audit_logs`

## Tests

```bash
npm test
```

Covered:
- login success
- login failure
- auth required on protected routes
- user sees only their own executions
- admin sees all executions
- user cannot access another user's execution


