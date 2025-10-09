# -------- 1️⃣ Build stage --------
FROM node:lts-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./

# Cài dependencies để build
RUN npm ci

# Copy toàn bộ project
COPY . .

# Build Next.js app
RUN npm run build

# -------- 2️⃣ Run stage --------
FROM node:22-slim AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3001

# Copy file cần thiết
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public

RUN npm ci --omit=dev

EXPOSE 3001

CMD ["npm", "start"]
