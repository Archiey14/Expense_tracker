# Expense Tracker

A full-stack expense tracker where users can sign up, log in, and track their income and expenses with a dashboard summary and monthly trend chart.

## Features

- **Authentication** — signup (with optional profile photo upload) and login using JWT, passwords hashed with bcrypt
- **Protected routes** — all transaction endpoints require a valid JWT; frontend redirects unauthenticated users to `/login`
- **Income & Expense tracking** — add, edit, and delete entries, each with a category/source, amount, date, and an optional emoji icon
- **Dashboard** — total balance, total income, total expense, a list of recent transactions, and a bar chart of income vs. expense for the last 7 months
- **Toast notifications** for success/error feedback on every action

## Screenshots

**Login**
![Login page](docs/screenshots/login.png)

**Dashboard** — totals, recent transactions, and monthly income vs. expense chart
![Dashboard](docs/screenshots/dashboard.png)

**Income**
![Income page](docs/screenshots/income.png)

**Expense**
![Expense page](docs/screenshots/expense.png)

## Tech Stack

**Backend:** Node.js, Express, JWT, bcrypt, Multer (file uploads), flat JSON files as the data store (no database setup required)

**Frontend:** React 19, Vite, React Router, Tailwind CSS, Axios, Recharts, react-hot-toast, emoji-picker-react

## Project Structure

```
Expense_tracker/
├── backend/
│   ├── controllers/       # request handlers (auth, transactions)
│   ├── middleware/        # JWT auth guard, multer upload config
│   ├── routes/             # Express route definitions
│   ├── utils/fileDB.js    # read/write helpers for the JSON data files
│   ├── data/               # users.json, transactions.json (the "database")
│   ├── uploads/            # uploaded profile photos
│   └── server.js
└── frontend/expense_tracker/
    ├── src/
    │   ├── pages/           # Login, SignUp, Dashboard Home, Income, Expense
    │   ├── components/      # layouts, cards, forms, modal, inputs
    │   ├── context/         # UserContext (current logged-in user)
    │   ├── hooks/           # useUserAuth (protects dashboard pages)
    │   └── utils/           # axios instance, API paths, validators
    └── index.html
```

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### 1. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file in `backend/` (see `.env.example`):

```
JWT_SECRET=replace_with_a_long_random_string
PORT=8000
```

Start the backend:

```bash
npm run dev
```

The API runs at `http://localhost:8000`.

### 2. Frontend setup

```bash
cd frontend/expense_tracker
npm install
npm run dev
```

The app runs at `http://localhost:5173` (Vite's default port).

## API Reference

All `/api/transactions/*` routes require an `Authorization: Bearer <token>` header.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/signup` | Create an account (`multipart/form-data`: fullName, email, password, profilePic\*) |
| POST | `/api/auth/login` | Log in (`fullName`/`password` → returns JWT) |
| GET | `/api/auth/profile` | Get the logged-in user's profile |
| POST | `/api/transactions` | Add an income or expense entry |
| GET | `/api/transactions?type=income\|expense` | List the user's transactions, optionally filtered by type |
| PUT | `/api/transactions/:id` | Update a transaction |
| DELETE | `/api/transactions/:id` | Delete a transaction |
| GET | `/api/transactions/dashboard` | Totals, recent transactions, and last-7-months chart data |

\* `profilePic` is optional.

## Known Limitations / Possible Next Steps

- Data is stored in flat JSON files rather than a real database — fine for a demo/assignment, but not safe for concurrent writes at scale. A natural next step would be migrating to MongoDB.
- No search, filtering by date range, or pagination on the transaction lists yet.
- No password reset / forgot-password flow.