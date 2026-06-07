# 💰 ExpenseFlow — Personal Expense Tracker

A modern, full-stack personal expense tracker built with the **MERN Stack** (MongoDB, Express.js, React.js, Node.js). Features JWT authentication, interactive analytics, CSV export, dark mode, and a responsive SaaS-style design.

![MERN Stack](https://img.shields.io/badge/Stack-MERN-green?style=flat-square)
![License](https://img.shields.io/badge/License-ISC-blue?style=flat-square)

---

## ✨ Features

### Authentication
- 🔐 User Registration & Login
- 🔑 JWT-based Authentication
- 🛡️ Protected Routes
- 🚪 Logout Functionality

### Expense Management
- ➕ Add, Edit, Delete Expenses
- 📋 View Expense Details
- 🏷️ 8 Predefined Categories (Food, Travel, Shopping, Entertainment, Education, Health, Bills, Other)

### Dashboard
- 💰 Total Expenses Overview
- 📅 Monthly Expense Summary
- 📊 Category-wise Breakdown
- 🕐 Recent Transactions

### Analytics & Charts
- 📈 Monthly Spending Trend (Area/Bar Charts)
- 🥧 Category Distribution (Pie Chart)
- 📊 Spending Overview with Progress Bars
- ⏱️ Configurable Time Range (3M / 6M / 12M)

### Search & Filters
- 🔍 Search by Title and Notes
- 📂 Filter by Category
- 📅 Filter by Date Range
- 💵 Filter by Amount Range
- 📄 Pagination with Page Navigation
- 🔃 Sort: Latest/Oldest/Highest/Lowest

### Bonus Features
- 📥 **CSV Export** — Download expenses as CSV
- 🌓 **Dark Mode** — Full light/dark theme toggle
- 📱 **Responsive Design** — Mobile, Tablet, Desktop
- ⏳ **Skeleton Loaders** — Loading placeholders
- ❌ **Error Handling** — Invalid inputs, auth errors, network failures, empty states
- 🔔 **Toast Notifications** — Success and error feedback

---

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|-----------|---------|
| React.js (Vite) | UI Framework |
| React Router DOM | Client-side Routing |
| Axios | HTTP Client |
| Context API + useReducer | State Management |
| Recharts | Charts & Analytics |
| Tailwind CSS v4 | Styling |
| React Hot Toast | Notifications |
| React Icons (Heroicons) | Icon Library |
| date-fns | Date Formatting |

### Backend
| Technology | Purpose |
|-----------|---------|
| Node.js | Runtime |
| Express.js | API Framework |
| MongoDB Atlas | Database |
| Mongoose | ODM |
| JWT (jsonwebtoken) | Authentication |
| bcryptjs | Password Hashing |
| express-validator | Input Validation |
| Helmet | Security Headers |
| Morgan | Request Logging |
| CORS | Cross-Origin Support |

---

## 📁 Project Structure

```
Personal Expense Tracker/
├── backend/
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js   # Auth logic
│   │   └── expenseController.js # Expense CRUD + stats
│   ├── middleware/
│   │   ├── authMiddleware.js   # JWT verification
│   │   ├── errorMiddleware.js  # Error handling
│   │   └── validateMiddleware.js # Input validation
│   ├── models/
│   │   ├── User.js             # User schema
│   │   └── Expense.js          # Expense schema
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── expenseRoutes.js
│   ├── utils/
│   │   ├── generateToken.js    # JWT signing
│   │   └── csvExport.js        # CSV conversion
│   ├── .env                    # Environment variables
│   ├── server.js               # Entry point
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/         # Reusable UI components
│   │   │   ├── Sidebar.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── StatsCard.jsx
│   │   │   ├── ExpenseTable.jsx
│   │   │   ├── ExpenseForm.jsx
│   │   │   ├── SearchFilter.jsx
│   │   │   ├── Pagination.jsx
│   │   │   ├── ConfirmModal.jsx
│   │   │   ├── SkeletonLoader.jsx
│   │   │   ├── EmptyState.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Expenses.jsx
│   │   │   ├── AddExpense.jsx
│   │   │   ├── EditExpense.jsx
│   │   │   ├── Analytics.jsx
│   │   │   └── NotFound.jsx
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   └── ThemeContext.jsx
│   │   ├── hooks/
│   │   │   ├── useExpenses.js
│   │   │   └── useDebounce.js
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   ├── authService.js
│   │   │   └── expenseService.js
│   │   ├── layouts/
│   │   │   ├── AppLayout.jsx
│   │   │   └── AuthLayout.jsx
│   │   ├── utils/
│   │   │   ├── constants.js
│   │   │   └── formatters.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** v18+ installed
- **MongoDB Atlas** account (free tier works)
- **npm** or **yarn**

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd "Personal Expense Tracker"
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create/edit the `.env` file:

```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/expense-tracker?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRE=30d
CLIENT_URL=http://localhost:5173
```

> ⚠️ Replace `MONGO_URI` with your actual MongoDB Atlas connection string.

Start the backend:

```bash
npm run dev
```

The API will run on `http://localhost:5000`.

### 3. Frontend Setup

```bash
cd frontend
npm install
```

The `.env` file is already configured:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

The app will open on `http://localhost:5173`.

---

## 📡 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/me` | Get current user (protected) |

### Expenses (all protected)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/expenses` | List expenses (paginated, filtered, sorted) |
| POST | `/api/expenses` | Create expense |
| GET | `/api/expenses/:id` | Get single expense |
| PUT | `/api/expenses/:id` | Update expense |
| DELETE | `/api/expenses/:id` | Delete expense |
| GET | `/api/expenses/stats` | Dashboard statistics |
| GET | `/api/expenses/analytics` | Monthly trend data |
| GET | `/api/expenses/export` | Export as CSV |

### Query Parameters for GET `/api/expenses`
| Param | Type | Description |
|-------|------|-------------|
| `page` | number | Page number (default: 1) |
| `limit` | number | Items per page (default: 10, max: 50) |
| `sort` | string | `-date`, `date`, `-amount`, `amount` |
| `category` | string | Filter by category |
| `startDate` | ISO date | Filter start date |
| `endDate` | ISO date | Filter end date |
| `minAmount` | number | Minimum amount |
| `maxAmount` | number | Maximum amount |
| `search` | string | Search title & notes |

---

## 🌐 Deployment

### Frontend → Vercel
1. Push code to GitHub
2. Import project on [Vercel](https://vercel.com)
3. Set root directory to `frontend`
4. Add environment variable: `VITE_API_URL=https://your-backend-url.onrender.com/api`
5. Deploy

### Backend → Render
1. Push code to GitHub
2. Create a new **Web Service** on [Render](https://render.com)
3. Set root directory to `backend`
4. Build command: `npm install`
5. Start command: `node server.js`
6. Add environment variables (MONGO_URI, JWT_SECRET, etc.)
7. Deploy

### Database → MongoDB Atlas
1. Create a free cluster at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a database user
3. Whitelist your IP (or `0.0.0.0/0` for all)
4. Copy the connection string to your `.env`

---

## 📄 License

This project is licensed under the ISC License.

---

Built with ❤️ using the MERN Stack
