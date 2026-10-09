# 🌴 Wayfarer Ceylon – Frontend Web Application

Modern, high-performance Single Page Application (SPA) for the **Wayfarer Ceylon** luxury tour booking, custom itinerary designer, and administrative operations portal.

---

## 🎨 Tech Stack & Libraries

- **Framework:** React 19 + TypeScript + Vite 8
- **Styling:** Tailwind CSS 4 + Lucide React Icons + Framer Motion
- **State Management:**
  - **Server State:** TanStack React Query v5 (Optimistic caching & query invalidation)
  - **Client State:** Zustand (Auth session persistence & bespoke itinerary builder)
- **Forms & Validations:** React Hook Form + Zod v4 schemas
- **Interactive Maps & Charts:** Leaflet / React-Leaflet & Recharts
- **Notifications:** Sonner Toast Notifications

---

## 🌐 Application Portals & Key Features

### 1. Guest & Public Storefront
- **Curated Tour Catalog:** Filter by duration, price, category, and destinations with interactive itinerary previews.
- **Bespoke 3-Step Custom Tour Builder:** Interactive multi-day route designer with live pricing estimates.
- **Fleet Showcase:** Luxury chauffeur-driven SUVs, high-roof vans, and safari cruisers.
- **WhatsApp Concierge Integration:** Deep-link quotation generator routed dynamically to admin settings.
- **Guest Self-Service Lookup:** Real-time booking tracking and status verification.

### 2. Operations & Admin Management Portal (`/admin`)
- **Interactive Operations Dashboard:** Real-time booking metrics, revenue analytics, and tour popularity.
- **Fleet Dispatch Modal:** Automated WhatsApp dispatch requests to vehicle transport partners.
- **Tour & Destination Editors:** Rich media gallery management, day-by-day itinerary builders.
- **System Settings:** Agency branding, 24/7 hotline numbers, currency rules, and booking policies.

---

## ⚙️ Prerequisites

- **Node.js:** `v22.12.0` or newer ([Download Node 22](https://nodejs.org/))
- **npm:** `v10` or newer

---

## 🚀 Setup & Local Installation

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Create a `.env` file in `code/frontend/`:
```ini
VITE_APP_API_BASE_URL=http://localhost:3000/api/v1
```

### 3. Start Development Server
```bash
npm run dev
```
*Frontend will run at: `http://localhost:5173`*

---

## 📜 Available NPM Scripts

| Script | Command | Description |
| :--- | :--- | :--- |
| `dev` | `npm run dev` | Launch Vite development server with Hot Module Replacement (HMR) |
| `build` | `npm run build` | Type-check with TypeScript and build production bundle into `dist/` |
| `preview` | `npm run preview` | Locally preview the production build |
| `lint` | `npm run lint` | Run ESLint across all TypeScript / React components |
| `format` | `npm run format` | Auto-format codebase using Prettier |

---

## 🔧 Troubleshooting Guide

### 1. `API Requests Failing / Network Error`
- **Cause:** Backend API is not running or CORS is misconfigured.
- **Fix:** Ensure the backend API is running at `http://localhost:3000/api/v1` and check `VITE_APP_API_BASE_URL` in `.env`.

### 2. `Port 5173 Already in Use`
- **Fix:** Vite will automatically increment to port `5174`. To force port 5173, terminate the conflicting process.

### 3. `Failed to Fetch Images / Broken Image Icons`
- **Fix:** All static assets are located in `public/images/`. Verify your backend has run `npm run db:seed` to ensure database records reference active image paths.

### 4. `TypeScript Build Errors (npm run build)`
- **Fix:** Run `npx tsc -b` to identify any type mismatches or missing property definitions.
