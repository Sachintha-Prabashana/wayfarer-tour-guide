# ─── STAGE 1: Build ───────────────────────────────────────────────────────────
FROM node:22-alpine AS builder

WORKDIR /app

# Install native dependencies & OpenSSL for Prisma engine
RUN apk add --no-cache python3 make g++ openssl

COPY package*.json ./
COPY tsconfig*.json ./
COPY nest-cli.json ./
COPY prisma7.config.ts ./
COPY src/core/database/schemas/schema.prisma ./src/core/database/schemas/

RUN npm ci

# Generate Prisma Client
RUN npx prisma generate

# Copy source code and build NestJS bundle
COPY src/ ./src/
RUN npm run build

# Prune devDependencies to keep image slim
RUN npm prune --production

# ─── STAGE 2: Production Runtime ──────────────────────────────────────────────
FROM node:22-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production

# Install OpenSSL runtime for Prisma
RUN apk add --no-cache openssl wget

# Security: Create non-root user
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nestjs

# Copy built assets and production node_modules from builder
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/src/core/database/schemas ./src/core/database/schemas
COPY --from=builder /app/prisma7.config.ts ./

USER nestjs

EXPOSE 3000

CMD ["node", "dist/main.js"]
