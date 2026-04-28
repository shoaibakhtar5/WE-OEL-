# Student Feedback Management System

Full-stack assignment project using Express.js, MongoDB, and React.

## Features

- Submit student feedback with validations.
- View all feedback with pagination.
- Filter feedback by subject.
- Show average rating for selected subject.
- Mock admin authentication for feedback list access.

## Backend Setup (`backend`)

1. Copy `.env.example` to `.env`.
2. Set `MONGO_URI` to your MongoDB connection string.
3. Start backend:

```bash
npm install
npm run dev
```

Backend runs at `http://localhost:5000`.

### API Endpoints

- `POST /feedback`
- `GET /feedbacks?page=1&limit=5`
- `GET /feedbacks/:subject`

## Frontend Setup (`frontend`)

```bash
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`.

## Mock Admin Login

- Password: `admin123`
