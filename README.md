# MediCore — Enterprise Health Platform

A production-grade B2B Healthcare SaaS frontend built with Vite + React 18 + TypeScript, styled to Awwwards-quality from Google Stitch design exports.

## Tech Stack

| Layer | Technology |
|---|---|
| Build | Vite 6 + React 18 + TypeScript (strict) |
| State | Redux Toolkit |
| Routing | React Router v6 |
| Styling | Tailwind CSS v3 |
| Auth | Firebase v10 (email/password) |
| Animations | Framer Motion |
| Charts | Recharts |
| Notifications | Service Worker Push API |

## Getting Started

### 1. Clone & install

```bash
npm install
```

### 2. Configure Firebase

Copy `.env.example` to `.env` and fill in your Firebase project credentials:

```
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
```

> Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com), enable **Email/Password authentication**, and copy the SDK config values.

### 3. Run

```bash
npm run dev
```

Navigate to `http://localhost:5173`. The app redirects unauthenticated users to `/login`.

### 4. Build for production

```bash
npm run build
```

## Features

- **Login** — Firebase auth with client-side validation, error states, loading spinner
- **Dashboard** — KPI stat cards with staggered Framer Motion entrance, activity feed, bar chart, test notification button
- **Analytics** — Date range toggle, Recharts line + bar charts, metric tiles
- **Patient List** — Search, grid/list view toggle (Redux-persisted), sortable table
- **Patient Detail** — Vitals panel, medical history timeline, clinician notes
- **Service Worker** — Push notification via SW, permission gating, graceful denied state
- **Error Boundaries** — Each route wrapped in `<ErrorBoundary>`
- **Code Splitting** — All pages lazy-loaded with `React.lazy` + `Suspense`

## Folder Structure

```
src/
├── app/                  # Router + App shell
├── features/
│   ├── auth/             # Login, useAuth, AuthProvider, AuthGuard
│   ├── dashboard/        # Dashboard page + StatCard
│   ├── analytics/        # Analytics page with Recharts
│   └── patients/         # Patient list, card, detail
├── components/
│   ├── ui/               # Badge, Button, ErrorBoundary
│   └── layout/           # Sidebar, TopBar, PageWrapper
├── store/                # Redux slices (auth, patients)
├── hooks/                # useAppDispatch, useNotifications
├── lib/                  # firebase.ts, mockData.ts
└── types/                # Global TypeScript interfaces
public/
└── sw.js                 # Service worker
```

## Design

See [DESIGN.md](./DESIGN.md) for color tokens, typography, and component specs.
