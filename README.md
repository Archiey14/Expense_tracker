# Expense Tracker

A personal finance app I built to track income, expenses, and monthly budgets — all in one place. It started as a simple tracker but grew into something with a proper dashboard, savings insights, budget alerts, and profile management.

---

## What it does

At its core it's pretty straightforward — you log in, add your income and expenses, set budgets for categories you tend to overspend on, and the dashboard shows you where you stand. A few things I'm happy with:

- The **savings pie chart** on the dashboard breaks down which months you actually saved money and highlights your best one
- **Budget progress bars** change colour as you approach the limit (amber at 75%, red when over) and show you the exact overage amount right on the card
- Over-budget alerts only pop up as toasts on the Budgets page — not every time you open the dashboard, which gets annoying fast
- You can **edit your profile** by hovering over your avatar in the sidebar — a pencil icon appears, click it and a modal lets you update your name, email or photo without leaving the page

---

## Screenshots

**Login**
![Login](docs/screenshots/login.png)

**Dashboard** — balance summary, recent transactions, monthly bar chart
![Dashboard](docs/screenshots/dashboard.png)

**Dashboard (scrolled)** — budget preview and savings pie chart
![Dashboard budgets and savings](docs/screenshots/dashboard-budgets-savings.png)

**Budgets** — progress bars, over-budget warnings, toasts
![Budgets](docs/screenshots/budgets.png)

**Income** — filterable list with month selector
![Income](docs/screenshots/income.png)

**All Transactions** — everything in one place, searchable
![Transactions](docs/screenshots/transactions.png)

---

## Tech stack

**Backend** — Node.js + Express, JWT auth, bcrypt for passwords, Multer for photo uploads, flat JSON files as the data store (no database setup needed)

**Frontend** — React 19, Vite, React Router v6, Tailwind CSS v4, Axios, Recharts, react-hot-toast, emoji-picker-react

---

## Getting started

You'll need Node.js 18+ and npm.

### 1. Start the backend

```bash
cd backend
npm install
```

Create a `.env` file in `backend/` — there's a `.env.example` to copy from:

```
JWT_SECRET=any_long_random_string
PORT=8000
```

```bash
npm run dev
```

API runs at `http://localhost:8000`.

### 2. Start the frontend

```bash
cd frontend/expense_tracker
npm install
npm run dev
```

App runs at `http://localhost:5173`.

---

## API

Protected routes need an `Authorization: Bearer <token>` header.

### Auth

| Method | Endpoint | What it does |
|---|---|---|
| POST | `/api/auth/signup` | Create account (`multipart/form-data` — `fullName`, `email`, `password`, optional `profilePic`) |
| POST | `/api/auth/login` | Sign in — returns a JWT + user object |
| GET | `/api/auth/profile` | Get the logged-in user |
| PUT | `/api/auth/profile` | Update name, email, or profile photo |

### Transactions

| Method | Endpoint | What it does |
|---|---|---|
| POST | `/api/transactions` | Add an income or expense entry |
| GET | `/api/transactions` | List transactions (filter by `?type=income\|expense`, month, year, search) |
| PUT | `/api/transactions/:id` | Edit a transaction |
| DELETE | `/api/transactions/:id` | Delete a transaction |
| GET | `/api/transactions/dashboard` | Summary totals + recent transactions + monthly chart data |

### Budgets

| Method | Endpoint | What it does |
|---|---|---|
| POST | `/api/budgets` | Set a monthly limit for a category |
| GET | `/api/budgets` | Get all budgets with live `spent`, `percentUsed`, `status`, and `remaining` |
| DELETE | `/api/budgets/:id` | Remove a budget |

---

## Project structure

```
Expense_tracker/
├── backend/
│   ├── controllers/
│   │   └── authController.js       # signup, login, getProfile, updateProfile
│   ├── middleware/
│   │   ├── authMiddleware.js        # JWT guard
│   │   └── uploadMiddleware.js      # Multer — images only, 2 MB cap
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── transactionRoutes.js
│   │   └── budgetRoutes.js
│   ├── utils/fileDB.js              # read/write helpers for the JSON files
│   ├── data/                        # users.json, transactions.json, budgets.json
│   ├── uploads/                     # stored profile photos
│   └── server.js
└── frontend/expense_tracker/
    └── src/
        ├── pages/
        │   ├── Auth/                # Login, SignUp
        │   └── Dashboard/
        │       ├── Home.jsx         # Main dashboard
        │       ├── Income.jsx
        │       ├── Expense.jsx
        │       ├── Budgets.jsx
        │       ├── AllTransactions.jsx
        │       └── RecentTransactions.jsx
        ├── components/
        │   ├── layouts/
        │   │   ├── AuthLayout.jsx   # Login/signup shell with entrance animations
        │   │   ├── DashboardLayout.jsx
        │   │   ├── SideMenu.jsx     # Sidebar with hover-to-edit avatar
        │   │   ├── Navbar.jsx
        │   │   └── InfoCard.jsx
        │   ├── cards/
        │   │   ├── TransactionChart.jsx    # Monthly bar chart
        │   │   ├── BudgetProgressCard.jsx  # Colour-coded progress bar
        │   │   ├── SavingsPieChart.jsx     # Monthly savings breakdown
        │   │   └── TransactionInfoCard.jsx
        │   ├── forms/
        │   │   ├── AddTransactionForm.jsx
        │   │   ├── AddBudgetForm.jsx
        │   │   ├── EditProfileForm.jsx
        │   │   └── TransactionFilters.jsx
        │   ├── inputs/
        │   │   ├── Input.jsx
        │   │   ├── ProfilePhotoSelector.jsx
        │   │   ├── TagInput.jsx
        │   │   └── EmojiPickerPopup.jsx
        │   └── Modal.jsx
        ├── context/UserContext.jsx   # global user state
        ├── hooks/useUserAuth.js      # auth guard for dashboard pages
        └── utils/
            ├── axiosInstance.js
            ├── apiPaths.js
            ├── data.js
            └── helper.js
```

---

## Known limitations

- Data lives in JSON files which is fine for a project/demo but would need a real database (MongoDB, Postgres, etc.) before going anywhere near production
- No pagination on the transaction list yet — could get slow with a lot of entries
- No forgot-password / reset flow
- Budget editing re-creates the entry via POST instead of a proper PUT — something to clean up later
