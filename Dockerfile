# Используем официальный Node.js образ
FROM node:20-alpine AS base

# Устанавливаем рабочую директорию
WORKDIR /app

# Копируем файлы package.json и yarn.lock
COPY package.json yarn.lock ./

# Устанавливаем зависимости
RUN yarn install --frozen-lockfile

# Копируем остальные файлы проекта
COPY . .

# Сборка приложения
RUN yarn build

# Production stage
FROM node:20-alpine AS production

WORKDIR /app

# Копируем только необходимые файлы
COPY --from=base /app/.output /app/.output
COPY --from=base /app/package.json /app/package.json

# Устанавливаем только production зависимости
RUN yarn install --production --frozen-lockfile

# Открываем порт
EXPOSE 3000

# Устанавливаем переменную окружения
ENV NODE_ENV=production

# Запускаем приложение
CMD ["node", ".output/server/index.mjs"]
