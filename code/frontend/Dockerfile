# ─── STAGE 1: Build Vite React SPA ───────────────────────────────────────────
FROM node:22-alpine AS builder

WORKDIR /app

ARG VITE_APP_API_BASE_URL=http://localhost:3000/api/v1
ENV VITE_APP_API_BASE_URL=$VITE_APP_API_BASE_URL

COPY package*.json ./
RUN npm ci

COPY . ./
RUN npm run build

# ─── STAGE 2: Nginx Production Server ─────────────────────────────────────────
FROM nginx:alpine

# Copy custom Nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy build artifacts to nginx public html directory
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
