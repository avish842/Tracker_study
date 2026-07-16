# Complete Study & Skill Tracker – Frontend Pages & Run Both Servers

## Overview

The **backend is ~95% complete** — all 17 models, 21 controllers, 21 services, 18 repositories, 19 route files, middleware, helpers, validators, sockets, cron jobs, and config are built.

The **frontend has the foundation** (layout, 15 UI components, 20 API modules, 8 hooks, 4 stores, utils) **but is missing almost all page implementations** — only `Dashboard.jsx` (with mock data) and `NotFound.jsx` exist.

## Current Status

### ✅ Backend (Done)
- All 17 Mongoose models with indexes and soft-delete
- Full MVC: Controllers → Services → Repositories (Repository Pattern)
- JWT Auth with refresh tokens, bcrypt, role-based authorization
- Middleware: errorHandler, auth, authorize, rateLimiter, upload, validate
- Helpers: analytics, heatmap, progress, spacedRepetition, streak, xpCalculator
- Config: db, env, logger (Winston), swagger, cors, cloudinary, firebase
- Utils: ApiError, ApiResponse, asyncHandler, pagination, queryBuilder, tokenUtils
- WebSockets (Socket.io) for real-time notifications & timer sync
- Cron jobs for reminders, cache cleanup, streak resets
- Constants: badges, notification types, roles, XP values

### ✅ Frontend Foundation (Done)
- Vite + React + TailwindCSS v4 + Framer Motion
- Layout: AppLayout, Sidebar, Navbar, MobileNav
- 15 UI components: Button, Card, Modal, Input, Select, Tabs, Toast, Skeleton, etc.
- 20 API modules with Axios interceptors (token refresh)
- 8 custom hooks including generic CRUD hook factory
- 4 Zustand stores: auth, timer, theme, UI
- Utils, constants, animation config

### ❌ Frontend Missing (To Build)
- **16 page components** (only Dashboard + NotFound exist)
- Dashboard uses mock data (needs to connect to API)
- No routes defined beyond `/` and `*`
- No QueryClient provider wrapping the app
- No Toaster component in the app
- No Command Palette component
- No ErrorBoundary

## Proposed Changes

Given the massive scope (16+ full pages), I'll build **all core pages** with the glassmorphism dark theme already established, connecting to the real API hooks. Each page will be a fully functional, premium UI.

---

### Phase 1: App Infrastructure

#### [MODIFY] [main.jsx](file:///e:/WebDev/study-tracker/client/src/main.jsx)
- Wrap with `QueryClientProvider` from TanStack Query
- Add `Toaster` from react-hot-toast

#### [MODIFY] [App.jsx](file:///e:/WebDev/study-tracker/client/src/App.jsx)  
- Add all routes with lazy loading + Suspense
- Add ErrorBoundary wrapper
- Add CommandPalette global component
- Proper login page (instead of inline placeholder)

#### [MODIFY] [Sidebar.jsx](file:///e:/WebDev/study-tracker/client/src/components/layout/Sidebar.jsx)
- Use the NAV_ITEMS from constants + lucide-react icons
- Add bottom nav items (Settings, Profile)
- Add more sidebar links for all pages (Calendar, Revision, Resources, Achievements, etc.)

---

### Phase 2: All Pages (16 new page components)

#### [NEW] `pages/Auth.jsx` – Login/Register with Google OAuth
#### [NEW] `pages/Categories.jsx` – CRUD grid with color-coded cards
#### [NEW] `pages/Subjects.jsx` – Subjects list with progress bars, tree structure
#### [NEW] `pages/SubjectDetail.jsx` – Single subject with topics tree, expand/collapse
#### [NEW] `pages/Skills.jsx` – Skills grid with proficiency levels
#### [NEW] `pages/StudyTimer.jsx` – Pomodoro timer with subject/topic picker, session API
#### [NEW] `pages/Notes.jsx` – Notes list + Markdown editor with preview
#### [NEW] `pages/Goals.jsx` – Goals CRUD with progress bars, status filters
#### [NEW] `pages/Analytics.jsx` – Charts (weekly/monthly/yearly), heatmap, category distribution
#### [NEW] `pages/Calendar.jsx` – react-big-calendar with events
#### [NEW] `pages/Revision.jsx` – Due revisions, spaced repetition review interface
#### [NEW] `pages/Resources.jsx` – Resource links CRUD
#### [NEW] `pages/Achievements.jsx` – Badge grid, earned vs locked
#### [NEW] `pages/DailyLogs.jsx` – Daily activity log
#### [NEW] `pages/Settings.jsx` – Dark mode, theme, notification prefs, export/import
#### [NEW] `pages/Profile.jsx` – User profile, XP bar, stats
#### [NEW] `pages/Notifications.jsx` – Notification list, mark read

---

### Phase 3: Additional Components

#### [NEW] `components/CommandPalette.jsx` – Ctrl+K global search
#### [NEW] `components/ErrorBoundary.jsx` – React error boundary
#### [NEW] `components/Heatmap.jsx` – GitHub-style contribution heatmap
#### [NEW] `components/TreeView.jsx` – Subject → Topics → Subtopics tree

---

### Phase 4: Dashboard Enhancement

#### [MODIFY] [Dashboard.jsx](file:///e:/WebDev/study-tracker/client/src/pages/Dashboard.jsx)
- Connect to real API hooks (useDashboardStats, useRecentActivity, etc.)
- Add heatmap widget, pie chart, upcoming deadlines

---

## Open Questions

> [!IMPORTANT]
> **MongoDB Connection**: Your `.env` has a real MongoDB Atlas connection string. I'll use it as-is. The server should connect without issues.

> [!IMPORTANT]  
> **Firebase Auth**: The auth flow uses Firebase Google Sign-In on the frontend → sends `idToken` to backend. Since Firebase config is present in both `.env` files, I'll implement the proper Google sign-in flow. However, if Firebase Admin SDK setup isn't complete on the backend (no service account JSON), auth may fail at runtime — the backend currently has `firebase.js` config but needs a service account key file. **I'll add a local email/password auth fallback** so the app works immediately without Firebase setup.

> [!NOTE]
> **Scope**: Building 16 pages + 4 components + infrastructure changes in one go. Each page will be functional but focused on core features. Advanced features (drag-drop calendar events, file uploads in notes) will have the UI scaffolded but may need the backend endpoints to be running for full functionality.

## Verification Plan

### Manual Verification
1. Start backend: `cd server && npm run dev` 
2. Start frontend: `cd client && npm run dev`
3. Verify all pages render without errors
4. Test navigation between all routes
5. Test login flow
6. Verify API calls from Dashboard
