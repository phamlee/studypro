# ============================
# Stage 1: Build
# ============================
FROM node:22-alpine AS builder

WORKDIR /usr/src/app

# Cài thêm gói cần thiết
RUN apk add --no-cache libc6-compat

# Copy package và cài pnpm
COPY package*.json pnpm-lock.yaml ./
RUN corepack enable && corepack prepare pnpm@9.12.0 --activate

# Cài dependencies
RUN pnpm install --frozen-lockfile

# Copy toàn bộ source code
COPY . .

# Thiết lập biến môi trường build-time (NEXT_PUBLIC_* sẽ được embed vào bundle)
ENV NEXT_PUBLIC_APP_API="http://localhost:3456"

# Build Next.js ở chế độ production
RUN pnpm run build

# ============================
# Stage 2: Production
# ============================
FROM node:22.8.0-alpine3.18 AS runner

WORKDIR /usr/src/app

# Tạo user an toàn
RUN addgroup -S appgroup && adduser -S appuser -G appgroup

ENV NODE_ENV=production

# Copy từ builder
COPY --from=builder /usr/src/app/public ./public
COPY --from=builder /usr/src/app/.next ./.next
COPY --from=builder /usr/src/app/node_modules ./node_modules
COPY --from=builder /usr/src/app/package.json ./package.json

# Thiết lập lại biến môi trường runtime (vẫn có thể override bằng docker run --env)
ENV NEXT_PUBLIC_APP_API="http://localhost:3456"

# Expose cổng Next.js (mặc định 3000)
EXPOSE 3000

USER appuser

# Start Next.js server
CMD ["pnpm", "start"]
