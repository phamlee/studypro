# -------- 1️⃣ Build stage --------
FROM node:18-bullseye AS builder

WORKDIR /app

# Copy package files
COPY package.json pnpm-lock.yaml ./

# Cài pnpm và dependencies
RUN corepack enable && corepack prepare pnpm@9.12.0 --activate
RUN pnpm install --frozen-lockfile

# Copy toàn bộ project
COPY . .

# Build Next.js app
RUN pnpm build

# -------- 2️⃣ Run stage --------
FROM node:18-slim AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3001
ENV NODE_OPTIONS=--max-old-space-size=2048

# Copy chỉ những gì cần thiết từ builder
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/pnpm-lock.yaml ./pnpm-lock.yaml
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/node_modules ./node_modules

# Expose cổng
EXPOSE 3001

# Lệnh khởi chạy
CMD ["pnpm", "start"]
