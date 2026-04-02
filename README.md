# Finance Backend API

A backend for a finance dashboard system that handles financial records, user roles, and summary analytics. Built as part of a backend developer screening assignment for Zorvyn.

---

## What it does

The system lets different types of users interact with financial data based on their role:

- **Admins** can manage users, create and edit financial records, and see everything
- **Analysts** can view records and access dashboard analytics
- **Viewers** get a read-only look at the dashboard summary

It's a REST API built with Node.js and Express, using SQLite as the database (via Prisma ORM) and JWT for authentication.

---

## Tech stack

| Layer | Technology |
|---|---|
| Runtime & Framework | Node.js + Express |
| Database | SQLite (file-based, no server needed) |
| ORM | Prisma |
| Authentication | JWT via jsonwebtoken |
| Password hashing | bcryptjs |
| Input validation | Zod |
| API docs | Swagger UI (swagger-jsdoc) |
| Dev tooling | Nodemon |

---

## Project structure

```
src/
├── config/           env and config values
├── middleware/       auth, role guard, validation, error handler
├── routes/           route definitions (with Swagger JSDoc)
├── controllers/      request/response handling
├── services/         business logic and database queries
├── schemas/          Zod validation schemas
├── utils/            prisma client, custom error class, pagination helper
└── docs/             swagger config

prisma/
├── schema.prisma     database schema
├── seed.js           demo data
└── dev.db            SQLite database file (generated)
```

Each request flows through: **Route → Controller → Service → Prisma**. Controllers only deal with HTTP (parsing requests, sending responses). Services contain all the business logic and database interaction. This separation makes the code easy to follow, debug, and extend.

---

## Getting started

### Prerequisites

- Node.js v18 or higher
- npm

### Setup

```bash
# Clone the repo
git clone <repo-url>
cd finance-backend

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Create the database and run migrations
npx prisma migrate dev

# Seed with demo data (3 users + 20 financial records)
npm run seed

# Start the development server
npm run dev
```

Server starts at `http://localhost:3000`  
Interactive API docs at `http://localhost:3000/api-docs`

### Available scripts

| Script | What it does |
|---|---|
| `npm run dev` | Start with nodemon (auto-reload on save) |
| `npm start` | Start without auto-reload |
| `npm run seed` | Wipe and re-seed demo data |
| `npm run prisma:studio` | Open Prisma Studio (visual DB browser) |
| `npm run prisma:migrate` | Run pending migrations |

---

## Authentication

All endpoints except `/api/auth/register` and `/api/auth/login` require a JWT token.

**Step 1 — Get a token:**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "admin@example.com", "password": "admin123"}'
```

**Step 2 — Use it on every request:**
```
Authorization: Bearer <your-token>
```

Tokens expire after 24 hours.

---

## Demo credentials

After running `npm run seed`, these accounts are ready:

| Role | Email | Password | Can do |
|---|---|---|---|
| Admin | admin@example.com | admin123 | Everything |
| Analyst | analyst@example.com | analyst123 | View records + analytics |
| Viewer | viewer@example.com | viewer123 | Dashboard summary only |

---

## API reference

### Auth

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| POST | `/api/auth/register` | Create a new account | No |
| POST | `/api/auth/login` | Login and get JWT | No |

### Users

| Method | Endpoint | Description | Role |
|---|---|---|---|
| GET | `/api/users/me` | Get own profile | Any |
| GET | `/api/users` | List all users (paginated) | Admin |
| GET | `/api/users/:id` | Get user by ID | Admin |
| PATCH | `/api/users/:id` | Update role or status | Admin |
| DELETE | `/api/users/:id` | Deactivate a user | Admin |

### Financial records

| Method | Endpoint | Description | Role |
|---|---|---|---|
| POST | `/api/records` | Create a record | Admin |
| GET | `/api/records` | List records (filterable) | Admin, Analyst |
| GET | `/api/records/:id` | Get a single record | Admin, Analyst |
| PATCH | `/api/records/:id` | Update a record | Admin |
| DELETE | `/api/records/:id` | Soft-delete a record | Admin |

**Filtering options for `GET /api/records`:**

```
?type=income            income or expense
?category=salary        salary, rent, food, utilities, entertainment, travel, healthcare, other
?startDate=2026-01-01   records on or after this date
?endDate=2026-03-31     records on or before this date
?search=groceries       search within description
?page=1&limit=20        pagination (default: page 1, limit 20)
```

### Dashboard

| Method | Endpoint | Description | Role |
|---|---|---|---|
| GET | `/api/dashboard/summary` | Total income, expenses, net balance | Any |
| GET | `/api/dashboard/category-summary` | Totals grouped by category | Admin, Analyst |
| GET | `/api/dashboard/recent` | Last 10 transactions | Any |
| GET | `/api/dashboard/trends` | Monthly breakdown for last 12 months | Admin, Analyst |

---

## Access control

Role-based access is enforced through a `roleGuard` middleware factory — roles are checked in one place, not scattered as inline conditionals.

| Action | Viewer | Analyst | Admin |
|---|---|---|---|
| View dashboard summary & recent | Yes | Yes | Yes |
| View financial records | — | Yes | Yes |
| View category breakdown & trends | — | Yes | Yes |
| Create / edit / delete records | — | — | Yes |
| Manage users | — | — | Yes |

---

## Testing scenarios

Make sure the server is running (`npm run dev`) and the database is seeded (`npm run seed`) before running these.

---

### Scenario 1 — The full admin workflow

Login as admin, create a financial record, update it, then delete it.

```bash
# Login and save token
TOKEN=$(curl -s -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"admin123"}' \
  | node -e "process.stdin.resume();let d='';process.stdin.on('data',c=>d+=c);process.stdin.on('end',()=>console.log(JSON.parse(d).data.token))")

# Create a new record
curl -X POST http://localhost:3000/api/records \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"amount": 12000, "type": "income", "category": "other", "date": "2026-04-01", "description": "Consulting fee"}'

# Copy the record ID from above, then update it
RECORD_ID="paste-id-here"

curl -X PATCH http://localhost:3000/api/records/$RECORD_ID \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"amount": 15000, "description": "Consulting fee (revised)"}'

# Soft delete it
curl -X DELETE http://localhost:3000/api/records/$RECORD_ID \
  -H "Authorization: Bearer $TOKEN"

# Confirm it's gone (should return 404)
curl http://localhost:3000/api/records/$RECORD_ID \
  -H "Authorization: Bearer $TOKEN"
```

**Expected:** 201 on create → 200 on update with new amount → 200 on delete → 404 on fetch.

---

### Scenario 2 — Role boundaries

Demonstrates what happens when users try to access things outside their role.

```bash
# Login as viewer
VIEWER=$(curl -s -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"viewer@example.com","password":"viewer123"}' \
  | node -e "process.stdin.resume();let d='';process.stdin.on('data',c=>d+=c);process.stdin.on('end',()=>console.log(JSON.parse(d).data.token))")

# Login as analyst
ANALYST=$(curl -s -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"analyst@example.com","password":"analyst123"}' \
  | node -e "process.stdin.resume();let d='';process.stdin.on('data',c=>d+=c);process.stdin.on('end',()=>console.log(JSON.parse(d).data.token))")

# Viewer CAN see dashboard summary
curl http://localhost:3000/api/dashboard/summary \
  -H "Authorization: Bearer $VIEWER"

# Viewer CANNOT see records (403)
curl http://localhost:3000/api/records \
  -H "Authorization: Bearer $VIEWER"

# Viewer CANNOT see trends (403)
curl http://localhost:3000/api/dashboard/trends \
  -H "Authorization: Bearer $VIEWER"

# Analyst CAN see records
curl http://localhost:3000/api/records \
  -H "Authorization: Bearer $ANALYST"

# Analyst CANNOT create a record (403)
curl -X POST http://localhost:3000/api/records \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $ANALYST" \
  -d '{"amount": 500, "type": "expense", "category": "food", "date": "2026-04-01"}'

# Analyst CANNOT list users (403)
curl http://localhost:3000/api/users \
  -H "Authorization: Bearer $ANALYST"
```

**Expected:** Viewer gets 200 on summary, 403 on records and trends. Analyst gets 200 on records, 403 on create and user list.

---

### Scenario 3 — Validation and edge cases

Tests that the API rejects bad input and handles edge cases correctly.

```bash
TOKEN=$(curl -s -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"admin123"}' \
  | node -e "process.stdin.resume();let d='';process.stdin.on('data',c=>d+=c);process.stdin.on('end',()=>console.log(JSON.parse(d).data.token))")

# Negative amount (400)
curl -X POST http://localhost:3000/api/records \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"amount": -500, "type": "income", "category": "salary", "date": "2026-04-01"}'

# Invalid type — "loan" is not allowed (400)
curl -X POST http://localhost:3000/api/records \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"amount": 500, "type": "loan", "category": "salary", "date": "2026-04-01"}'

# Register with bad email and short password (400 with field errors)
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name": "A", "email": "notanemail", "password": "123"}'

# Duplicate email on register (409)
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name": "Someone", "email": "admin@example.com", "password": "password123"}'

# No token on protected route (401)
curl http://localhost:3000/api/records

# Request without Bearer prefix (401)
curl http://localhost:3000/api/records \
  -H "Authorization: justaplainstring"

# Non-existent record (404)
curl http://localhost:3000/api/records/this-id-does-not-exist \
  -H "Authorization: Bearer $TOKEN"
```

**Expected:** All return errors with clear messages — no 500s, no crashes, proper status codes throughout.

---

## Response format

All responses follow a consistent structure:

```json
// Success
{
  "success": true,
  "data": { },
  "meta": { "page": 1, "limit": 20, "total": 45, "totalPages": 3 }
}

// Error
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    { "field": "amount", "message": "Amount must be a positive number" }
  ]
}
```

The `meta` field only appears on paginated list responses.

---

## Data model

### User

| Field | Type | Notes |
|---|---|---|
| id | UUID | Auto-generated |
| name | string | Min 2 characters |
| email | string | Unique |
| password | string | bcrypt hashed, never returned |
| role | string | viewer / analyst / admin |
| isActive | boolean | Defaults to true |

### FinancialRecord

| Field | Type | Notes |
|---|---|---|
| id | UUID | Auto-generated |
| amount | float | Must be positive |
| type | string | income or expense |
| category | string | salary, rent, food, utilities, entertainment, travel, healthcare, other |
| date | datetime | |
| description | string | Optional, max 500 chars |
| isDeleted | boolean | Soft delete — never physically removed |
| userId | UUID | FK → User (who created it) |

---

## Assumptions and design decisions

**Registration defaults to viewer role.** Anyone can register, but only admins can promote users to analyst or admin. This prevents privilege escalation through self-registration.

**Financial records are system-wide, not per-user.** All admins and analysts see the same pool of records. The `userId` field tracks who created a record, but doesn't restrict visibility.

**Soft delete instead of hard delete.** Deleting a financial record sets `isDeleted = true` rather than removing the row. This preserves history and avoids referential integrity issues. Deleted records are excluded automatically in every query.

**Categories are validated against a fixed list.** Rather than allowing freeform input (which leads to `"Food"`, `"food"`, `"FOOD"` all being different), categories are restricted to a known set: salary, rent, food, utilities, entertainment, travel, healthcare, other.

**SQLite for zero-config setup.** The database is a single file — nothing to install or configure. Swapping to PostgreSQL for production only requires changing the datasource provider in `schema.prisma` and running a migration. The application code stays the same.

**Trends query uses raw SQL.** SQLite doesn't support `DATE_TRUNC`, so the monthly grouping uses `prisma.$queryRaw` with SQLite's `strftime`. Prisma stores `DateTime` as Unix milliseconds internally, so the conversion `datetime(date/1000, 'unixepoch')` is applied before grouping.

**Admins cannot deactivate their own account.** The deactivation endpoint rejects requests where the target user ID matches the requesting user's ID, preventing accidental self-lockout.

---

## Error handling

HTTP status codes are used consistently across all endpoints:

| Code | When |
|---|---|
| 200 | Successful read or update |
| 201 | Resource created |
| 400 | Validation error or invalid request |
| 401 | Missing, invalid, or expired token |
| 403 | Valid token but insufficient role |
| 404 | Resource not found |
| 409 | Conflict — e.g. email already registered |
| 500 | Unexpected server error |
