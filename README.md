# PulseFlow Workflow Platform

PulseFlow is a full-stack workflow project built with **React**, **Node.js/Express**, and **Node-RED** for this technic interview by Renata Vasilescu.

The platform allows authenticated users to submit execution requests from the frontend, routes those requests through a backend API to Node-RED, tracks execution status while the process runs, and exposes those updates back to the frontend through **polling**.

In addition to the main application flow, the project includes an **admin control screen inside Node-RED**, where an administrator can monitor executions and trigger execution-related actions such as manual trigger, retry, and cancel.

---

## 1. Project Overview

### Main flow

1. A user logs into the frontend.
2. The user submits a process execution request.
3. The backend validates the request and sends it to Node-RED.
4. Node-RED chooses the execution branch based on the request `type`.
5. Node-RED pushes status updates back to the backend while the execution is running.
6. The frontend polls the backend periodically to retrieve the latest execution state.
7. The frontend displays status, progress, final result, and possible errors.
8. An admin can also use the Node-RED UI dashboard for process visibility and control.

---

## 2. Design Direction / Application Vibe

The frontend was intentionally designed with a **young, vibrant, editorial aesthetic** instead of a generic dashboard look.

### Visual direction
The visual identity combines:
- neon nightclub color gradients
- editorial / luxury-inspired typography and spacing
- glowing glassmorphism panels
- vivid motion and layered color washes
- cocktail-lounge inspired atmosphere

### Reasoning behind the design
The goal of the design was not only to make the interface visually distinctive, but also to make the workflow feel **alive**.

A standard admin panel can make orchestration systems feel static and mechanical. In contrast, this project treats executions as something dynamic and in motion. The moving color background, glowing components, and bold composition were chosen to reinforce:
- the idea of live process flow
- the visibility of state transitions
- the contrast between normal user interaction and admin control
- a memorable presentation quality for the technical interview context

### UX reasoning
The styling is expressive, but the structure remains practical:
- important actions are still clearly grouped
- execution status is easy to read
- polling feedback is visible
- result and error states are emphasized
- role information is always present

So the visual direction is intentionally high-impact, while the information hierarchy remains functional.

---

## 3. Tech Stack

### Frontend
- React
- Vite
- Context API for auth/session state
- Custom polling hooks/components
- Custom editorial-neon UI styling

### Backend
- Node.js
- Express
- JWT authentication
- Role-based authorization
- SQLite persistence in the bonus backend version
- Audit logging
- Session records with expiration support

### Workflow layer
- Node-RED
- Node-RED Dashboard
- Branching execution logic
- Status callback integration with the backend

---

## 4. Repository / Folder Structure

### Frontend
```text
frontend-editorial-neon-v2/
```

### Backend
Use the upgraded backend version:
```text
backend-api-bonus/
```

### Node-RED
```text
node-red-workflow/
```

---

## 5. How to Run the Project

Use **3 terminals** and start the services in this order:

### 5.1 Backend

```powershell
cd C:\Users\Renata\Desktop\mixo\backend-api-bonus
npm install
npm run dev
```

Backend base URL:
```text
http://localhost:4000
```

---

### 5.2 Node-RED

If `node-red-dashboard` is not already installed, install it once:

```powershell
cd $env:USERPROFILE\.node-red
npm install node-red-dashboard
```

Then start Node-RED:

```powershell
cd C:\Users\Renata\Desktop\mixo\node-red-workflow
$env:BACKEND_BASE_URL="http://localhost:4000"
$env:INTERNAL_API_KEY="change-me"
$env:ADMIN_USERNAME="admin"
$env:ADMIN_PASSWORD="admin123"
npx node-red
```

Node-RED URLs:
```text
Editor:    http://127.0.0.1:1880
Dashboard: http://127.0.0.1:1880/ui
```

After opening the editor, make sure the flow is imported and click **Deploy**.

---

### 5.3 Frontend

```powershell
cd C:\Users\Renata\Desktop\mixo\frontend-editorial-neon
npm install
npm run dev
```

Frontend URL:
```text
http://localhost:5173
```

---

## 6. Demo Credentials

```text
Admin: admin / admin123
User:  user / user123
```

---

## 7. Architecture Explanation

The system is split into three layers with clear responsibilities.

### Frontend
Responsible for:
- login flow
- displaying authenticated user and role
- submitting execution requests
- polling execution status
- rendering progress, results, and errors
- role-based UI behavior

### Backend
Responsible for:
- authentication
- authorization
- request validation
- orchestration between frontend and Node-RED
- execution status storage and retrieval
- execution history tracking
- session handling
- audit logging
- exposing a stable API contract

### Node-RED
Responsible for:
- execution logic
- branching based on request type
- intermediate status updates
- final structured process response
- admin-side process control through the Node-RED dashboard

---

## 8. Authentication / Role Model

The application uses mock demo users, but role-based access control is enforced in both frontend and backend.

### Roles
- `Admin`
- `User`

### User behavior
A normal user:
- can log in
- can create process execution requests
- can view the status and result of their own executions
- cannot access another user's execution details

### Admin behavior
An admin:
- can log in
- can create process execution requests
- can view all executions
- can use the Node-RED UI dashboard for process control and operational visibility

### Authentication implementation
- `POST /auth/login` returns a JWT token, user info, and role
- Protected backend routes require a valid bearer token
- The bonus backend stores session records and supports token/session expiration handling

---

## 9. Polling Strategy

Polling is mandatory in this project and is implemented in the frontend.

### Strategy
- After an execution is created, the frontend periodically calls:
  - `GET /executions/:id`
- Polling continues until a final state is reached:
  - `completed`
  - `failed`
  - `cancelled`

### Why polling was used
Polling was chosen because it was explicitly required by the assignment and provides a simple, reliable mechanism for reflecting execution state changes without introducing WebSocket complexity.

### What the frontend displays during polling
- current status
- current step
- execution progress
- execution history / trail
- final result
- errors (if any)

---

## 10. Backend API Contract

### Authentication
#### `POST /auth/login`
Authenticates a user and returns:
- token
- user info
- role

Example request:
```json
{
  "username": "admin",
  "password": "admin123"
}
```

---

### Process execution
#### `POST /executions`
Creates a new execution:
- validates request body
- creates the execution record
- dispatches to Node-RED
- returns the execution ID

Example request:
```json
{
  "type": "transform",
  "payload": {
    "text": "Hello neon world"
  }
}
```

---

#### `GET /executions/:id`
Returns:
- execution status
- current step / progress
- execution history
- final result (if available)
- error (if any)

---

#### `GET /executions`
Returns executions depending on role:
- `User` -> only their own executions
- `Admin` -> all executions

---

### Internal callback
#### `POST /internal/executions/:id/status`
Used by Node-RED to push status updates back into the backend.

---

## 11. Node-RED Logic Description

Node-RED acts like a lightweight state machine / branching execution engine.

### Input format
Node-RED receives a backend-generated request containing:
- `executionId`
- `type`
- `payload`
- callback URL for status updates

### Execution paths
The flow supports multiple logic paths:

#### `transform`
Transforms input text and returns a structured output.

Example behavior:
- receives text
- performs transformation logic
- pushes multiple status updates
- returns final result

#### `validate`
Validates and enriches the incoming payload.

#### `external-call`
Simulates or performs a mock external service/API call.

### Status updates
During execution, Node-RED pushes intermediate updates such as:
- `pending`
- `processing`
- `waiting`
- `completed`
- `failed`
- `cancelled` (when applicable)

### Final response shape
Node-RED returns a consistent structured response including:
- execution ID
- final status
- final step
- result
- error

---

## 12. Node-RED UI Description

The project includes a **Node-RED UI screen** for admin use.

### Purpose
This screen demonstrates that Node-RED is not only processing requests, but also exposing operational control.

### Admin dashboard features
- current execution visibility
- live metrics
- execution feed
- audit feed
- manual trigger
- retry selected execution
- cancel selected execution

This satisfies the requirement that the Node-RED UI should allow an admin to:
- view process state
- trigger or control execution-related actions
- observe status changes

### UI rationale
The main React application was designed as the polished user-facing experience, while the Node-RED UI was intentionally kept more operational and utility-focused. This creates a clear separation between:
- the expressive end-user interface
- the practical admin workflow console

---

## 13. Status Tracking Model

Execution state is tracked across backend and Node-RED using:
- a main execution record
- execution history / events
- optional audit records

Typical lifecycle:
1. `created`
2. `queued-for-node-red`
3. `received-by-node-red`
4. intermediate branch-specific steps
5. final state:
   - `completed`
   - `failed`
   - `cancelled`

This makes it possible for the frontend to render both:
- the current state
- the full execution trail

---

## 14. Database Persistence (Bonus)

The upgraded backend version persists data in SQLite.

Database file location:
```text
backend-api-bonus/data/workflow-platform.db
```

Stored entities include:
- users
- sessions
- executions
- execution events / history
- audit logs

This bonus was added so execution data survives backend restarts.

---

## 15. Assumptions Made

The following assumptions were made while implementing the project:

1. **Mock authentication is acceptable**  
   The assignment explicitly allowed mock authentication, so demo users were used instead of a full user registration system.

2. **Node-RED UI is an admin operational surface**  
   The Node-RED dashboard is intended for administrators, while regular users interact through the frontend application.

3. **Polling is required and preferred**  
   Since the assignment required polling, WebSockets were intentionally not introduced.

4. **Simplified process logic is acceptable**  
   The exact internal logic of each Node-RED branch is intentionally lightweight and designed to demonstrate branching, status updates, and orchestration clearly.

5. **SQLite is sufficient for persistence**  
   Since this is a technical interview project and not a production deployment, SQLite was chosen as the simplest durable persistence layer.

6. **Expressive UI can still be functional**  
   The frontend uses a high-impact visual style, but all major decisions were made to preserve usability, status clarity, and role visibility.

---

## 16. Bonus Items

### Implemented
- execution persistence in a database
- audit logs
- more than two execution paths in Node-RED
- expiration / session handling in the upgraded backend
- dashboard metrics in Node-RED UI
- backend unit/integration tests

### Note on tests
Automated tests were executed successfully through an isolated Windows-safe test runner to avoid SQLite file-locking issues during repeated local runs.

---

## 17. Known Notes

- If `http://127.0.0.1:1880/ui` returns `Cannot GET /ui`, install `node-red-dashboard` in:
  ```powershell
  cd $env:USERPROFILE\.node-red
  npm install node-red-dashboard
  ```

- If PowerShell blocks `.ps1` scripts:
  ```powershell
  Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
  ```

---

## 18. Deliverables Included

This submission includes:
- frontend source code
- backend source code
- Node-RED flows
- README with:
  - run instructions
  - architecture explanation
  - authentication / role model
  - polling strategy
  - Node-RED logic description
  - assumptions made

---

## 19. Final Summary

This project implements a complete multi-layer workflow platform with:
- authenticated React frontend
- role-based backend API
- Node-RED execution orchestration
- frontend polling for live execution updates
- admin control screen inside Node-RED
- bonus persistence, audit, metrics, session, and testing improvements

The final system demonstrates consistent communication across all layers:
```text
Frontend -> Backend -> Node-RED -> Backend -> Frontend
Admin -> Node-RED UI -> process control / execution visibility
```
