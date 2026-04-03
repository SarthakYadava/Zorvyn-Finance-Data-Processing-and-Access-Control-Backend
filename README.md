# Zorvyn Finance Dashboard

Backend-focused finance dashboard assignment for Zorvyn. The project includes:

- a REST API with authentication, role-based access control, record management, and dashboard analytics
- a light Next.js frontend for demonstrating the backend flows visually
- Swagger documentation for direct API evaluation

This submission is designed to show backend thinking first, while still providing a usable interface for demo and review.

## Overview

The system supports three roles:

- `admin`: full access to users, records, analytics, and demo reset
- `analyst`: read access to records and deeper dashboard insights
- `viewer`: read-only access to summary-level dashboard data

Core backend capabilities:

- user registration and login
- JWT authentication
- role-based route protection
- create, read, update, and soft-delete financial records
- filtering and pagination for records
- dashboard summary, category totals, recent activity, and trends
- validation with useful error responses
- SQLite persistence through Prisma
- Swagger API docs at `/api-docs`

Frontend capabilities:

- login screen with seeded demo accounts and role explanations
- dashboard view with KPI cards, trends, category chart, and recent activity
- transactions page for listing, filtering, creating, editing, and deleting records
- admin-only reset button to restore default demo data

## Tech Stack

| Layer | Technology |
|---|---|
| Backend runtime | Node.js |
| Backend framework | Express |
| Database | SQLite |
| ORM | Prisma |
| Auth | JWT + bcryptjs |
| Validation | Zod |
| API docs | Swagger UI |
| Frontend | Next.js 16 + React 19 + TypeScript |
| Frontend data fetching | TanStack Query |
| Charts | Recharts |

## Current Project Structure

```text
.
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── (auth)/login/
│   │   │   ├── (dashboard)/dashboard/
│   │   │   ├── (dashboard)/transactions/
│   │   │   ├── globals.css
│   │   │   └── layout.tsx
│   │   ├── components/
│   │   │   ├── auth/
│   │   │   ├── dashboard/
│   │   │   ├── layout/
│   │   │   ├── transactions/
│   │   │   └── ui/
│   │   ├── contexts/
│   │   ├── hooks/
│   │   ├── lib/
│   │   ├── schemas/
│   │   └── types/
│   ├── package.json
│   └── next.config.ts
├── prisma/
│   ├── migrations/
│   ├── dev.db
│   ├── schema.prisma
│   ├── seed.js
│   └── seedData.js
├── src/
│   ├── config/
│   ├── controllers/
│   ├── docs/
│   ├── middleware/
│   ├── routes/
│   ├── schemas/
│   ├── services/
│   ├── utils/
│   ├── app.js
│   └── server.js
├── .env.example
├── package.json
└── README.md
```

Request flow:

`Route -> Controller -> Service -> Prisma`

The frontend talks to the backend API through role-aware pages and React Query hooks.

## Setup

### Prerequisites

- Node.js 18+
- npm

### Environment

Create `.env` in the project root, or copy from `.env.example`.

Example:

```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="your-secret-key-here"
JWT_EXPIRES_IN="24h"
PORT=3000
NODE_ENV="development"
```

## How To Run

### 1. Backend

From the project root:

```powershell
npm install
npx prisma generate
npx prisma migrate dev
npm run seed
npm run dev
```

Backend URLs:

- API: `http://localhost:3000`
- Swagger docs: `http://localhost:3000/api-docs`
- Health check: `http://localhost:3000/api/health`

### 2. Frontend

Open a second terminal:

```powershell
cd frontend
npm install
npm run dev
```

Frontend URL:

- App: `http://localhost:3001` or whatever port Next prints in the terminal

## Available Scripts

### Root scripts

| Script | Purpose |
|---|---|
| `npm run dev` | Start backend with nodemon |
| `npm start` | Start backend normally |
| `npm run seed` | Reset DB to seeded demo state |
| `npm run setup` | Run migration and seed |
| `npm run prisma:migrate` | Run Prisma migration |
| `npm run prisma:generate` | Generate Prisma client |
| `npm run prisma:studio` | Open Prisma Studio |

### Frontend scripts

Run these inside `frontend/`:

| Script | Purpose |
|---|---|
| `npm run dev` | Start Next.js frontend |
| `npm run build` | Production build |
| `npm start` | Start production frontend |
| `npm run lint` | Run ESLint |

## Demo Credentials

After `npm run seed`, these users are available:

| Role | Email | Password | Access |
|---|---|---|---|
| Admin | `admin@example.com` | `admin123` | Full backend + frontend access |
| Analyst | `analyst@example.com` | `analyst123` | Read records + analytics |
| Viewer | `viewer@example.com` | `viewer123` | Summary dashboard only |

## API Summary

### Auth

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/auth/register` | Register a new user as viewer |
| `POST` | `/api/auth/login` | Login and receive JWT |

### Users

| Method | Endpoint | Role |
|---|---|---|
| `GET` | `/api/users/me` | Any authenticated user |
| `GET` | `/api/users` | Admin |
| `GET` | `/api/users/:id` | Admin |
| `PATCH` | `/api/users/:id` | Admin |
| `DELETE` | `/api/users/:id` | Admin |

### Records

| Method | Endpoint | Role |
|---|---|---|
| `POST` | `/api/records` | Admin |
| `GET` | `/api/records` | Admin, Analyst |
| `GET` | `/api/records/:id` | Admin, Analyst |
| `PATCH` | `/api/records/:id` | Admin |
| `DELETE` | `/api/records/:id` | Admin |

Supported record filters:

```text
type=income|expense
category=salary|rent|food|utilities|entertainment|travel|healthcare|other
startDate=2026-01-01
endDate=2026-03-31
search=groceries
page=1
limit=20
```

### Dashboard

| Method | Endpoint | Role |
|---|---|---|
| `GET` | `/api/dashboard/summary` | Any authenticated user |
| `GET` | `/api/dashboard/category-summary` | Admin, Analyst |
| `GET` | `/api/dashboard/recent` | Any authenticated user |
| `GET` | `/api/dashboard/trends` | Admin, Analyst |
| `POST` | `/api/dashboard/reset-demo` | Admin |

## Role Behaviour

| Action | Viewer | Analyst | Admin |
|---|---|---|---|
| View summary KPIs | Yes | Yes | Yes |
| View recent activity | Yes | Yes | Yes |
| View category chart and trends | No | Yes | Yes |
| View transactions page | No | Yes | Yes |
| Create, edit, delete records | No | No | Yes |
| Reset demo dataset | No | No | Yes |
| Manage users | No | No | Yes |

## Swagger

Swagger is intentionally kept in the project even though a frontend exists.

Why:

- this is a backend-heavy assignment
- evaluators can test backend routes directly
- it documents request/response shapes and role-protected routes clearly

Open:

- `http://localhost:3000/api-docs`

## Frontend Notes

The frontend is intentionally lightweight and demo-oriented. It exists to make the backend easier to review.

Included pages:

- `/login`
- `/dashboard`
- `/transactions`

Notable UI behaviour:

- role-aware navigation
- role-gated charts and transactions access
- admin-only add/edit/delete actions
- admin-only reset demo data button
- sign-out after demo reset because seeded users are recreated

## Test Scenarios

Make sure:

1. backend is running
2. frontend is running if you want UI-based testing
3. database has been seeded with `npm run seed`

### Scenario 1: Admin end-to-end flow

Goal: prove full record management works.

1. Log in as `admin@example.com / admin123`
2. Open `/transactions`
3. Create a new record
4. Edit the same record
5. Delete the record
6. Confirm dashboard numbers and recent activity update

Expected:

- admin can access dashboard and transactions
- add/edit/delete actions are visible
- record changes persist
- deleted record disappears from normal views

### Scenario 2: Analyst permissions

Goal: prove read-only analyst access.

1. Log in as `analyst@example.com / analyst123`
2. Open dashboard
3. Confirm trends and category chart are visible
4. Open transactions
5. Confirm records list and filters work
6. Confirm no create/edit/delete action is available

Expected:

- analyst can view records and analytics
- analyst cannot mutate records

### Scenario 3: Viewer restrictions

Goal: prove summary-only access.

1. Log in as `viewer@example.com / viewer123`
2. Open dashboard
3. Confirm summary and recent activity are visible
4. Confirm transactions page is not accessible

Expected:

- viewer can access high-level dashboard
- viewer cannot access record management or deeper analytics

### Scenario 4: Demo reset

Goal: verify reset-to-default behaviour.

1. Log in as admin
2. Create one or more records
3. Click `Reset Demo Data`
4. Confirm the reset
5. Log in again with admin credentials

Expected:

- custom/newer data is removed
- seeded records and users are restored
- admin is signed out after reset

### Scenario 5: API validation and edge cases

Use Swagger or curl/Postman.

Examples to test:

- create record with negative amount
- create record with invalid type
- call protected route without token
- call admin route as analyst
- register duplicate email
- fetch non-existent record

Expected:

- proper `400`, `401`, `403`, `404`, or `409` responses
- no crashes or unexpected `500` responses in normal validation cases

## Example API Login

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"admin@example.com\",\"password\":\"admin123\"}"
```

Use the returned token as:

```text
Authorization: Bearer <token>
```

## Response Shape

Successful responses:

```json
{
  "success": true,
  "data": {},
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 45,
    "totalPages": 3
  }
}
```

Error responses:

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    { "field": "amount", "message": "Amount must be a positive number" }
  ]
}
```

## Data Model

### User

| Field | Type | Notes |
|---|---|---|
| `id` | UUID | Auto-generated |
| `name` | string | Required |
| `email` | string | Unique |
| `password` | string | Hashed before storage |
| `role` | string | `viewer`, `analyst`, `admin` |
| `isActive` | boolean | Defaults to true |

### FinancialRecord

| Field | Type | Notes |
|---|---|---|
| `id` | UUID | Auto-generated |
| `amount` | float | Must be positive |
| `type` | string | `income` or `expense` |
| `category` | string | Fixed allowed list |
| `date` | datetime | Transaction date |
| `description` | string | Optional |
| `isDeleted` | boolean | Soft delete flag |
| `userId` | UUID | Creator reference |

## Assumptions

- anyone can register, but new registrations default to `viewer`
- financial records are shared across the system, not private per user
- soft delete is preferred over hard delete for records
- categories are from a fixed list to avoid inconsistent data entry
- SQLite is appropriate for a zero-config assignment setup
- the frontend is a demo layer; the backend remains the primary evaluation target

## Tradeoffs / Design Decisions

- **SQLite over PostgreSQL:** simpler setup and easier evaluation locally
- **Swagger kept alongside frontend:** useful for backend reviewers and faster API inspection
- **JWT auth with DB re-check on every request:** slightly more work per request, but role changes and deactivation apply immediately
- **Shared seeded reset flow:** same default dataset powers both CLI seeding and admin reset, avoiding drift
- **Light frontend only:** enough to demonstrate backend features without shifting the assignment away from backend priorities

## Error Handling

| Status | Meaning |
|---|---|
| `200` | Successful read/update/delete |
| `201` | Resource created |
| `400` | Validation or bad request |
| `401` | Missing or invalid token |
| `403` | Authenticated but forbidden |
| `404` | Resource not found |
| `409` | Conflict, such as duplicate email |
| `500` | Unexpected server error |

## Final Notes

This project is not intended to be production-complete. It is intentionally optimized for:

- clarity of backend structure
- correctness of role and data logic
- maintainable code separation
- simple local setup for evaluation
- enough frontend polish to demonstrate the backend cleanly
