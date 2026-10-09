# 🐳 Docker Deployment & QA Setup Guide
**Project:** Wayfarer Ceylon – Luxury Tour & Fleet Management Platform  
**Target Audience:** QA Engineers, Developers, and DevOps

---

## 📌 1. Overview

The Wayfarer platform is fully containerized with **automated dependency ordering, database migration, and test data seeding**. 

When running Docker Compose, the system automatically:
1. Boots **PostgreSQL 16** with health checking.
2. Runs **Prisma migrations and seeders** (creating admin accounts, settings, destinations, curated tours, and fleet vehicles).
3. Starts the **NestJS Backend API** (`:3000`).
4. Starts the **React Nginx Frontend** (`:5173`).

---

## ⚙️ 2. Prerequisites

Before starting, ensure you have:
1. **Docker Desktop** installed ([Download Docker](https://www.docker.com/products/docker-desktop/)).
2. Docker Desktop running (ensure the whale icon in your taskbar is green/active).
3. Git installed.

---

## 🚀 3. Quick Start (One Command)

From the project root directory (`tour-guide/`):

```bash
docker compose up --build
```

> **Tip (Background Mode):** To run in the background (detached mode):
> ```bash
> docker compose up --build -d
> ```

---

## 🌐 4. Access URLs & Default Credentials

Once the containers are started, access the application at:

| Service | URL | Description |
| :--- | :--- | :--- |
| **Frontend Web App** | [http://localhost:5173](http://localhost:5173) | Public storefront, tour booking, fleet dispatch, and admin portal |
| **Backend REST API** | [http://localhost:3000/api/v1](http://localhost:3000/api/v1) | Core REST API prefix |
| **API Health Check** | [http://localhost:3000/api/v1/health](http://localhost:3000/api/v1/health) | Container health monitor endpoint |

### 🔑 Default QA Test Credentials

| Role | Email | Password |
| :--- | :--- | :--- |
| **Super Admin** | `admin@wayfarer.com` | `Admin@123456` |

*(Use the Super Admin account to access `/admin` for fleet assignments, tour management, bookings, reviews, and system settings).*

---

## 🛠️ 5. Common QA & Management Commands

### 1. View Container Status & Health
```bash
docker compose ps
```
*All active containers (`wayfarer_db`, `wayfarer_api`, `wayfarer_frontend`) should display as `Up` or `healthy`.*

### 2. View Real-Time Logs
```bash
# View logs from all services simultaneously
docker compose logs -f

# View backend logs only
docker compose logs -f backend

# View frontend logs only
docker compose logs -f frontend

# View database logs only
docker compose logs -f postgres
```

### 3. Re-run Database Seeding (Reset Test Data)
If you created test bookings and want to re-seed the default tours, destinations, and fleet:
```bash
docker compose run --rm db-migrate-seed
```

### 4. Stop All Services
```bash
docker compose down
```

### 5. Clean Reset (Wipe Database & Volumes)
If you want to completely wipe the database volume and start 100% fresh:
```bash
docker compose down -v
docker compose up --build -d
```

---

## 🏗️ 6. Container Architecture Reference

```
tour-guide/
├── docker-compose.yml             # Orchestration & health-check sequencing
├── .env                           # Docker environment configuration
├── docs/
│   └── DOCKER_SETUP_GUIDE.md      # This guide
└── code/
    ├── backend/
    │   └── api/
    │       ├── Dockerfile         # Production NestJS image (Node 22 LTS)
    │       └── Dockerfile.seed    # Prisma migration & seeding runner
    └── frontend/
        ├── Dockerfile             # Production React build (Node 22 -> Nginx Alpine)
        └── nginx.conf             # SPA routing & static asset caching
```

---

## ❓ 7. QA Troubleshooting Guide

### Issue 1: `failed to connect to the docker API ... pipe/dockerDesktopLinuxEngine`
* **Cause**: Docker Desktop is not running.
* **Fix**: Open Docker Desktop from your Windows Start Menu, wait until it indicates "Engine Running", then re-run `docker compose up`.

### Issue 2: Port Conflict (e.g. `port 5432 or 3000 is already in use`)
* **Cause**: You may have a local PostgreSQL or NestJS dev server already running on your machine.
* **Fix**: Either stop your local PostgreSQL/Node services, or edit the root `.env` file to change the host port (e.g., `DB_PORT=5433`).

### Issue 3: How to test on Mobile / Local Network
* Open your PC's local IP (e.g., `http://192.168.1.50:5173`) from any mobile device connected to the same Wi-Fi network.
