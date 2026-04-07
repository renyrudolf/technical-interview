# PulseFlow Control Frontend

A vibrant React + Vite frontend for the technical interview workflow platform.

## Features

- Neon animated UI with moving shapes and glowing gradients
- Login screen
- Process execution screen
- Execution detail/status screen
- Role-based UI behavior
- Polling on dashboard and execution detail pages
- Duplicate submission prevention
- Loading, processing, completed, failed, and cancelled states
- Admin retry/cancel controls
- Clean component structure
- Connected to the backend contract already generated in `backend-api`

## Stack

- React
- Vite
- React Router
- Framer Motion
- Lucide React
- Plain CSS for the neon visual system

## Expected backend

This frontend expects the backend to be running at:

```bash
http://localhost:4000
```

You can change it in `.env`:

```bash
VITE_API_BASE_URL=http://localhost:4000
```

## Install

```bash
npm install
cp .env.example .env
npm run dev
```

## Build

```bash
npm run build
```

## Demo credentials

```txt
admin / admin123
user / user123
```

## Pages

- `/login`
- `/` dashboard / process execution screen
- `/executions/:id` execution detail / status screen

## Notes

- Dashboard refreshes the execution list every 5 seconds.
- Execution detail page polls every 2 seconds until a final status is reached.
- Admin-only actions are hidden for normal users.
