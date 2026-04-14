# Nexpenza Frontend

A production-grade React expense tracking frontend for the Nexpenza Spring Boot backend.

## Tech Stack

| Layer | Choice | Reason |
|-------|--------|--------|
| Framework | **Vite + React 18** | Instant HMR, fast builds, no overhead vs Next.js for a SPA |
| Language | **TypeScript** | End-to-end type safety reflecting backend DTOs |
| State / Server | **TanStack Query v5** | Server-state cache, background refetch, pagination |
| Client State | **Zustand** | Lightweight auth + theme persistence |
| Styling | **Tailwind CSS v3** | Utility-first, dark-mode via `class` strategy |
| Forms | **React Hook Form + Zod** | Performant validation, schema-first |
| HTTP | **Axios** | Interceptors for JWT injection + 401 redirect |
| Charts | **Recharts** | Composable, responsive charts |
| Routing | **React Router v6** | Code-split lazy pages |
| Notifications | **react-hot-toast** | Minimal, themeable toasts |

## Quick Start

### 1. Prerequisites

- Node.js >= 18
- npm >= 9
- Backend running at `http://localhost:8080`

### 2. Install

```bash
cd nexpenza-frontend
npm install
```

### 3. Configure environment

```bash
cp .env.example .env
# Edit .env:
# VITE_API_URL=http://localhost:8080
```

### 4. Run development server

```bash
npm run dev
# Opens at http://localhost:3000
```

### 5. Build for production

```bash
npm run build
# Output: dist/
```

## Folder Structure

```
src/
├── components/
│   ├── ui/           # Design system: Button, Input, Modal, Badge, Skeleton, EmptyState
│   ├── layout/       # Sidebar, AppLayout, ProtectedRoute
│   ├── expenses/     # ExpenseTable, ExpenseForm, FilterBar
│   └── dashboard/    # StatCard, Charts
├── hooks/            # useExpenses, useAuth (React Query mutations)
├── pages/            # LoginPage, RegisterPage, DashboardPage, ExpensesPage, AnalyticsPage, CategoriesPage
├── services/         # apiClient (Axios), authService, expenseService
├── store/            # authStore (Zustand), themeStore
├── types/            # TypeScript interfaces matching backend DTOs
└── utils/            # formatCurrency, formatDate, computeStats, CATEGORY_CONFIG
```

## Backend Integration

### Auth Flow

1. POST `/register` → `{ username, password }` → `"User registered successfully"`
2. POST `/login` → `{ username, password }` → raw JWT string
3. JWT stored in localStorage via Zustand persist
4. All subsequent requests: `Authorization: Bearer <jwt>`
5. 401/403 response → auto logout + redirect to `/login`

### Token expiry

The backend issues 1-hour JWTs with no refresh endpoint. When the token expires, the user is automatically redirected to login.

### CORS

Backend is configured for `http://localhost:3000`. For production, update `SecurityConfig.java`:

```java
config.setAllowedOrigins(List.of("https://your-frontend-domain.com"));
```

### API Endpoints Used

| Method | Path | Page |
|--------|------|------|
| POST | `/login` | Login |
| POST | `/register` | Register |
| GET | `/expenses?page=&size=&category=&minAmount=&maxAmount=&startDate=&endDate=` | Expenses, Dashboard |
| POST | `/expenses` | Add expense |
| PUT | `/expenses/{id}` | Edit expense |
| DELETE | `/expenses/{id}` | Delete expense |

## Deployment (Vercel)

1. Push to GitHub
2. Import project in [vercel.com](https://vercel.com)
3. Set environment variable: `VITE_API_URL=https://your-backend-api.com`
4. Deploy — Vercel auto-detects Vite

### vercel.json (add to root for SPA routing)

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/" }]
}
```

## Deployment (Netlify)

1. `npm run build`
2. Drag `dist/` folder to Netlify, or connect GitHub repo
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Add environment variable: `VITE_API_URL`
6. Create `public/_redirects`:

```
/* /index.html 200
```

## Backend Improvement Suggestions

1. **Add `createdAt`/`updatedAt` to `ExpenseResponseDTO`** — currently absent from the response, so dates don't display in the frontend. Add these fields to `ExpenseResponseDTO`.

2. **Add a `/me` endpoint** — `GET /me` returning `{ username, role }` avoids JWT decode on the frontend.

3. **Add JWT refresh** — 1-hour expiry is short for a SaaS app. Add a `POST /refresh` endpoint.

4. **Improve error responses** — Return structured JSON `{ "message": "..." }` instead of plain strings for consistency.

5. **Add `description` field to Expense** — Richer expense data for users.

6. **Add budget/limit per category** — A `Budget` table with `(userId, category, limitAmount, month)` enables budget tracking.

7. **Soft delete expenses** — Add `deletedAt` column instead of hard deletes for audit trail.

8. **Expand categories** — Current 4 categories (FOOD, TRAVEL, ENTERTAINMENT, OTHER) are limited. Consider user-defined categories.

## Bonus Features (Roadmap)

- [ ] Recurring expenses (weekly/monthly)
- [ ] Budget alerts when category spend > limit
- [ ] CSV export
- [ ] Email notifications
- [ ] Multi-currency support
