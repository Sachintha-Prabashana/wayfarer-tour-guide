# 🛡️ Wayfarer Ceylon – Backend API Service

Enterprise REST API backend for the **Wayfarer Ceylon** luxury inbound tourism, bespoke tour customization, and chauffeur-driven fleet operations platform.

---

## 🏛️ Architecture & Tech Stack

- **Framework:** NestJS 12 (Express Engine)
- **Runtime:** Node.js 22 LTS
- **Database & ORM:** PostgreSQL 16 + Prisma 7
- **Authentication:** JWT (Access & Refresh Tokens with Passport & Bcrypt)
- **Storage:** Cloudinary (Media Assets & Cloud CDN)
- **Validation:** `class-validator` & `class-transformer`
- **Logging & Monitoring:** `nestjs-pino` & `@nestjs/terminus` (Health Checks)

---

## 📦 Feature Modules

| Module | Route Prefix | Purpose |
| :--- | :--- | :--- |
| **Auth** | `/api/v1/auth` | JWT login, registration, token refresh, and logout |
| **Users** | `/api/v1/users` | Staff & customer account management, role-based access |
| **Tours** | `/api/v1/tours` | Curated multi-day package catalog, day-by-day itineraries |
| **Destinations** | `/api/v1/destinations` | Sri Lankan travel destination directory & imagery |
| **Vehicles & Types** | `/api/v1/vehicles`, `/api/v1/vehicle-types` | Fleet inventory, vehicle categories, passenger capacities |
| **Partners** | `/api/v1/partners` | External transport provider registry & contracts |
| **Drivers & Guides** | `/api/v1/drivers`, `/api/v1/guides` | Chauffeurs and SLTDA-licensed national tourist guides |
| **Bookings** | `/api/v1/bookings` | Tour bookings, custom trip builder requests, quotations |
| **Vehicle Requests** | `/api/v1/vehicle-requests` | WhatsApp fleet partner dispatch automation & token verification |
| **Settings** | `/api/v1/settings` | Agency branding, 24/7 hotline numbers, policies, tax rates |
| **Reviews** | `/api/v1/reviews` | Verified customer tour feedback & moderation |
| **Analytics** | `/api/v1/analytics` | Admin KPI metrics, revenue, and booking volume graphs |
| **Health** | `/api/v1/health` | Service liveness & database readiness checks |

---

## ⚙️ Prerequisites

- **Node.js:** `v22.12.0` or newer ([Download Node 22](https://nodejs.org/))
- **PostgreSQL:** `v16` or newer
- **npm:** `v10` or newer

---

## 🚀 Setup & Local Installation

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env` and configure your database credentials:
```bash
cp .env.example .env
```

Ensure your `.env` contains:
```ini
DATABASE_URL=postgresql://postgres:yourpassword@localhost:5432/tour-guide
NODE_ENV=development
PORT=3000
API_PREFIX=api/v1
FRONTEND_URL=http://localhost:5173
CORS_ORIGIN=http://localhost:5173,http://127.0.0.1:5173

JWT_SECRET=your-jwt-secret-key
JWT_REFRESH_SECRET=your-jwt-refresh-secret-key
JWT_ACCESS_EXPIRATION=15m
JWT_REFRESH_EXPIRATION=7d

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
CLOUDINARY_FOLDER=wayfarer

INITIAL_ADMIN_EMAIL=admin@wayfarer.com
INITIAL_ADMIN_NAME=Super Admin
INITIAL_ADMIN_PASSWORD=Admin@123456
```

### 3. Initialize Database Schema & Seed Data
```bash
# Generate Prisma Client
npm run prisma:generate

# Push schema to database
npm run db:push

# Populate database with initial seed data (Admins, Settings, Tours, Fleet)
npm run db:seed
```

### 4. Start Development Server
```bash
npm run start:dev
```
*API will run at: `http://localhost:3000/api/v1`*

---

## 📜 Available NPM Scripts

| Script | Command | Description |
| :--- | :--- | :--- |
| `start:dev` | `npm run start:dev` | Start API in watch/hot-reload mode |
| `build` | `npm run build` | Compile TypeScript into `dist/` |
| `start:prod` | `npm run start:prod` | Start production bundle |
| `db:seed` | `npm run db:seed` | Execute database seeder pipeline |
| `db:push` | `npm run db:push` | Synchronize Prisma schema with DB |
| `prisma:generate` | `npm run prisma:generate` | Regenerate Prisma client |
| `prisma:studio` | `npm run prisma:studio` | Visual browser GUI for database tables |
| `lint` | `npm run lint` | Fast linter check using Oxlint |
| `format` | `npm run format` | Auto-format codebase with Prettier |

---

## 🔧 Troubleshooting Guide

### 1. `DATABASE_URL is missing or cannot connect to PostgreSQL`
- **Cause:** PostgreSQL service is stopped or credentials in `.env` are incorrect.
- **Fix:** Verify PostgreSQL is running on port `5432` and `DATABASE_URL` matches your local password.

### 2. `Prisma Client is out of sync`
- **Fix:** Run `npx prisma generate` and restart the dev server.

### 3. `EBADENGINE Unsupported Engine Warning`
- **Cause:** Running Node.js versions older than `v22.12.0`.
- **Fix:** Upgrade your host Node.js to Node 22 LTS (`node -v` should show `v22.x.x`).

### 4. `Port 3000 Already in Use`
- **Fix:** Terminate existing processes on port 3000 or change `PORT=3001` in `.env`.
