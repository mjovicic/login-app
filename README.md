# Login App

A simple full-stack authentication starter built with React, Vite, Tailwind CSS, Express, MongoDB, and session-based auth.

The app currently supports:

- User registration
- Automatic login after registration
- Session-based user lookup
- Protected home screen
- Logout

## Tech Stack

- Frontend: React 19, TypeScript, Vite, Tailwind CSS, Axios, React Router
- Backend: Node.js, Express, TypeScript, Mongoose, `express-session`, `bcryptjs`
- Database: MongoDB

## Project Structure

```text
login-app/
|-- backend/
|   |-- src/
|   |   |-- models/
|   |   |   `-- User.ts
|   |   `-- server.ts
|   `-- package.json
|-- frontend/
|   |-- src/
|   |   |-- App.tsx
|   |   |-- Register.tsx
|   |   |-- Home.tsx
|   |   `-- index.css
|   `-- package.json
`-- README.md
```

## How It Works

1. A user registers from the frontend form.
2. The backend validates the input, checks whether the email already exists, hashes the password, and stores the user in MongoDB.
3. After successful registration, the backend stores the user ID in the session.
4. The frontend loads `/me` to confirm the active session and display the logged-in user.
5. Logout destroys the session and redirects back to the register page.

## Requirements

Before starting, make sure you have:

- Node.js 18+
- npm
- MongoDB running locally on `mongodb://127.0.0.1:27017`

## Getting Started

### 1. Install dependencies

Backend:

```bash
cd backend
npm install
```

Frontend:

```bash
cd frontend
npm install
```

### 2. Start MongoDB

Make sure your local MongoDB server is running.

The backend currently connects to:

```text
mongodb://127.0.0.1:27017/auth_app
```

### 3. Run the backend

```bash
cd backend
npm run dev
```

The API runs on:

```text
http://localhost:5000
```

### 4. Run the frontend

In a separate terminal:

```bash
cd frontend
npm run dev
```

The frontend runs on:

```text
http://localhost:5173
```

## Available Scripts

### Backend

```bash
npm run dev
```

Starts the Express server with `ts-node-dev`.

### Frontend

```bash
npm run dev
npm run build
npm run lint
npm run preview
```

## API Endpoints

### `POST /register`

Creates a new user, hashes the password, and stores the session.

Request body:

```json
{
  "firstName": "Jane",
  "lastName": "Doe",
  "email": "jane@example.com",
  "password": "secret123"
}
```

### `GET /me`

Returns the currently logged-in user from the active session.

### `POST /logout`

Destroys the current session.

## Current Notes

- CORS is currently configured only for `http://localhost:5173`
- The MongoDB connection string is hardcoded in `backend/src/server.ts`
- The session secret is hardcoded in `backend/src/server.ts`
- There is no login page yet, only registration plus session restore
- Environment variables are not set up yet

## Suggested Next Improvements

- Move secrets and config into `.env`
- Add a login endpoint and login screen
- Add better error handling and form validation
- Add a production session store instead of the default memory store
- Add tests for backend auth flow and frontend form behavior
