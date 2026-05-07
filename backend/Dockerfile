# ── Этап 1: сборка ──────────────────────────────────────────────────────────
FROM node:20-alpine AS builder
WORKDIR /app

# Сначала копируем только package.json — Docker кэширует этот слой.
# npm ci запускается заново только если изменился package-lock.json.
COPY package*.json ./
RUN npm ci

# Копируем исходники и компилируем TypeScript → dist/
COPY . .
RUN npm run build

# ── Этап 2: образ для запуска ────────────────────────────────────────────────
FROM node:20-alpine
WORKDIR /app

# Только production-зависимости (без @nestjs/cli, jest, ts-node и т.д.)
COPY package*.json ./
RUN npm ci --omit=dev

# Берём скомпилированный код из первого этапа
COPY --from=builder /app/dist ./dist

# Папка для загружаемых файлов (будет смонтирована как volume)
RUN mkdir -p uploads

EXPOSE 3001
CMD ["node", "dist/main"]
