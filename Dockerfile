# -------- 1️⃣ Build stage --------
FROM node:18-bullseye AS builder

WORKDIR /app

# Copy package files
COPY package.json pnpm-lock.yaml ./

# Enable pnpm
RUN corepack enable && corepack prepare pnpm@9.12.0 --activate

# Cài dependencies và build
RUN pnpm install --frozen-lockfile
COPY . .
RUN pnpm build

# -------- 2️⃣ Run stage --------
FROM node:18-slim AS runner

WORKDIR /app

# Copy pnpm binary từ builder sang runner
COPY --from=builder /usr/local/bin/pnpm /usr/local/bin/pnpm

ENV NODE_ENV=production
ENV PORT=3001
ENV NODE_OPTIONS=--max-old-space-size=2048

# Copy files cần thiết
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/pnpm-lock.yaml ./pnpm-lock.yaml
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/node_modules ./node_modules

# Expose cổng
EXPOSE 3001

# Start Next.js
CMD ["pnpm", "start"]
