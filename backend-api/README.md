# Backend API - Workflow Platform

This backend satisfies the required backend responsibilities :

- authentication
- role-based authorization
- execution request validation
- sending requests to Node-RED
- execution status tracking
- status exposure for frontend polling
- clear controller/service/integration separation

## Tech stack

- Node.js
- Express
- JWT auth
- Zod validation
- In-memory execution store
- Axios for Node-RED integration

## Folder structure

```txt
backend-api/
  package.json
  .env.example
  README.md
  src/
    app.js
    server.js
    config/
      constants.js
      env.js
    controllers/
      auth.controller.js
      execution.controller.js
      internal.controller.js
    middleware/
      auth.middleware.js
      error.middleware.js
      notFound.middleware.js
      role.middleware.js
      validate.middleware.js
    routes/
      auth.routes.js
      execution.routes.js
      internal.routes.js
    services/
      auth.service.js
      execution.mapper.js
      execution.service.js
      nodeRed.service.js
    store/
      execution.store.js
      user.store.js
    utils/
      apiError.js
      jwt.js
    validation/
      auth.validation.js
      execution.validation.js
```

## Install and run

```bash
npm install
cp .env.example .env
npm run dev
```

The API starts on `http://localhost:4000` by default.

## Mock users

```txt
admin / admin123 -> Admin
user / user123   -> User
```

## Required endpoints

### Auth

#### `POST /auth/login`

Request:
```json
{
  "username": "admin",
  "password": "admin123"
}
```

Response:
```json
{
  "token": "jwt-token",
  "user": {
    "id": "u_admin",
    "username": "admin",
    "role": "Admin"
  }
}
```

### Executions

All execution routes require `Authorization: Bearer <token>`.

#### `POST /executions`

Creates a new execution, validates the request, stores it, and asynchronously sends it to Node-RED.

Example request:
```json
{
  "type": "transform",
  "payload": {
    "text": "hello world"
  }
}
```

Example response:
```json
{
  "message": "Execution created successfully",
  "data": {
    "executionId": "1d965a3a-0c35-4d7d-8d79-52fe5771c9fc",
    "status": "pending",
    "step": "created"
  }
}
```

#### `GET /executions/:id`

Returns:
- execution status
- current progress/state
- final result if available
- error if any

#### `GET /executions`

Role behavior:
- `User` sees only their own executions
- `Admin` sees all executions

## Optional helper endpoints included

These endpoints are not part of the mandatory contract, but they make the backend usable with Node-RED control screens.

### `POST /executions/:id/cancel`
Admin-only. Marks a non-final execution as cancelled.

### `POST /executions/:id/retry`
Admin-only. Resets a failed/cancelled execution to pending and re-sends it to Node-RED.

## Internal callback endpoint for Node-RED

### `POST /internal/executions/:id/status`

This endpoint is called by Node-RED to update execution progress and final state.

Headers:
```txt
x-internal-api-key: <INTERNAL_API_KEY>
```

Example payload:
```json
{
  "status": "processing",
  "step": "transforming-text",
  "progress": 60,
  "result": null,
  "error": null
}
```

The same endpoint can also be used for final updates:
```json
{
  "status": "completed",
  "step": "finalized",
  "progress": 100,
  "result": {
    "message": "Process completed successfully",
    "output": "HELLO WORLD"
  },
  "error": null
}
```

## Node-RED request contract

When a new execution is created, the backend sends this payload to Node-RED:

```json
{
  "executionId": "uuid",
  "type": "transform",
  "payload": {
    "text": "hello world"
  },
  "requestedBy": {
    "userId": "u_user",
    "username": "user",
    "role": "User"
  },
  "callback": {
    "statusUrl": "http://localhost:4000/internal/executions/<id>/status"
  }
}
```

Headers sent by backend to Node-RED:
```txt
x-internal-api-key: <INTERNAL_API_KEY>
```

## Suggested Node-RED behavior

Branch on `type`:
- `transform`
- `validate`
- `external-call`

During processing, Node-RED should call the backend callback URL multiple times so the frontend can observe status changes through polling.

## Polling strategy

The frontend should call `GET /executions/:id` every 2 seconds until a final state is reached:

- `completed`
- `failed`
- `cancelled`

## Notes

- Execution persistence is in-memory to keep the MVP small and clean.

