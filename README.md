# 🌴 Wayfarer Ceylon – Luxury Inbound Tour & Fleet Platform

Wayfarer Ceylon is an enterprise-grade tourism, bespoke itinerary planning, and chauffeur-driven fleet management platform for Sri Lanka.

---

## 🚀 Quick Start with Docker

To run the entire platform (PostgreSQL Database, Auto-Migrations, Seed Data, NestJS Backend API, and React Frontend):

```bash
# 1. Clone repository
git clone <repo-url>
cd tour-guide

# 2. Start all services (Database -> Seeder -> Backend -> Frontend)
docker compose up --build -d
```

### 🌐 Access URLs:
- **Frontend Web App**: [http://localhost:5173](http://localhost:5173)
- **Backend API**: [http://localhost:3000/api/v1](http://localhost:3000/api/v1)
- **Health Check**: [http://localhost:3000/api/v1/health](http://localhost:3000/api/v1/health)
- **Super Admin Login**: `admin@wayfarer.com` / `Admin@123456`

---

## 📚 Detailed Documentation

For QA engineers, deployment guides, and management commands:
- 📖 **[Docker Deployment & QA Setup Guide](docs/DOCKER_SETUP_GUIDE.md)**