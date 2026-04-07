# Node-RED workflow package

This package gives you the **Node-RED flow + Node-RED dashboard** for the workflow platform.

It is designed to work with the backend you already started on `http://localhost:4000`.

## What is included

- `flows.json` — import this into Node-RED
- `package.json` — installs the dashboard dependency
- `README.md` — setup and run instructions
- `run-node-red.ps1` — Windows PowerShell launcher with env vars
- `run-node-red.sh` — bash launcher with env vars
- `settings-snippet.js` — optional Node-RED settings snippet for local file-backed context and basic protection notes

## What this flow implements

### Required Node-RED behavior

- receives a request from the backend at `POST /process`
- checks the internal API key
- inspects the input and branches on `type`
- updates execution status back to the backend during processing
- returns a final structured response

### Implemented execution paths

- `transform`
- `validate`
- `external-call`
- fallback failure path for unsupported types

### Statuses used

- `processing`
- `waiting`
- `completed`
- `failed`

The backend already creates the initial `pending` state before dispatching to Node-RED.

### Node-RED UI screen

The dashboard provides:

- live execution polling from the backend every 5 seconds
- status metrics cards
- execution feed
- audit log feed
- manual trigger button
- retry selected execution
- cancel selected execution

## Optional bonus features included here

Included in this package:

- more than two execution paths in Node-RED
- audit logs inside Node-RED flow context
- dashboard metrics in the Node-RED UI
- session-expiry-friendly dashboard behavior by re-authenticating as admin on each poll/action


## Prerequisites

- Node.js 18+
- your backend running on `http://localhost:4000`
- Node-RED installed globally or available through `npx`

Install Node-RED if needed:

```bash
npm install -g node-red
```

## Install dashboard dependency

Inside this folder run:

```bash
npm install
```

This installs `node-red-dashboard`.

## Environment variables

The flow expects these environment variables:

- `BACKEND_BASE_URL` — default `http://localhost:4000`
- `INTERNAL_API_KEY` — must match the backend `.env`
- `ADMIN_USERNAME` — default `admin`
- `ADMIN_PASSWORD` — default `admin123`

## Start Node-RED on Windows PowerShell

```powershell
cd node-red-workflow
npm install
./run-node-red.ps1
```

## Start Node-RED on macOS / Linux

```bash
cd node-red-workflow
npm install
chmod +x run-node-red.sh
./run-node-red.sh
```

## Import the flow

1. Open Node-RED at `http://localhost:1880`
2. Menu → **Import**
3. Paste the contents of `flows.json` or import the file directly
4. Click **Deploy**

## Dashboard URL

After deploy, the dashboard is usually here:

```txt
http://localhost:1880/ui
```

## How the dashboard works

The dashboard assumes only admins can access the Node-RED UI.

It logs into the backend using the admin demo credentials on every poll and on every control action, then calls:

- `GET /executions`
- `POST /executions`
- `POST /executions/:id/retry`
- `POST /executions/:id/cancel`

That keeps it compatible with the backend role model and avoids stale JWT issues.

## How the process flow works

### 1. Backend calls Node-RED

The backend sends:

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

### 2. Node-RED validates the internal API key

The request must include the same `x-internal-api-key` used by the backend.

### 3. Node-RED sends status callbacks

During execution the flow posts updates to:

```txt
POST <callback.statusUrl>
x-internal-api-key: <same internal key>
```

### 4. Node-RED returns a final structured response

Example final response:

```json
{
  "executionId": "123",
  "status": "completed",
  "step": "finalized",
  "progress": 100,
  "result": {
    "message": "Process completed successfully"
  },
  "error": null
}
```

## Backend values that must match

In the backend `.env`, make sure these still line up:

```env
NODERED_BASE_URL=http://localhost:1880
NODERED_PROCESS_PATH=/process
BACKEND_PUBLIC_URL=http://localhost:4000
INTERNAL_API_KEY=change-me
```

The same `INTERNAL_API_KEY` must be used by Node-RED.

## Recommended demo flow

1. Start backend
2. Start Node-RED
3. Import and deploy `flows.json`
4. Open frontend on `http://localhost:5173`
5. Create executions from frontend
6. Watch status changes on frontend and dashboard
7. Use dashboard buttons to retry or cancel executions

## Notes

- The dashboard refreshes by polling the backend every 5 seconds.
- Audit logs are stored in flow context.
- To keep audit logs across restarts, enable file-backed context storage using `settings-snippet.js`.
