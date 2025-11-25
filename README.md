# Notes App - SPA приложение для заметок

Приложение для управления заметками с todo-списками, реализованное на Nuxt 3 с использованием Composition API.

## Возможности

- ✅ Создание, редактирование и удаление заметок
- ✅ Управление списком задач (Todo) в каждой заметке
- ✅ Отметка задач как выполненных
- ✅ Undo/Redo функционал (Ctrl+Z / Ctrl+Shift+Z)
- ✅ Синхронизация с localStorage
- ✅ Модальные окна для подтверждений
- ✅ Адаптивная верстка
- ✅ Современный UI/UX дизайн
- ✅ Переиспользуемые компоненты
- ✅ TypeScript
- ✅ SCSS стили
- ✅ Pinia для управления состоянием

## Технологии

- **Nuxt 3** - Vue.js фреймворк
- **TypeScript** - типизация
- **Pinia** - state management
- **SCSS** - стилизация
- **UUID** - генерация уникальных ID
- **Docker** - контейнеризация

## Запуск с помощью Docker

Для быстрого развертывания приложения используйте Docker:

```bash
# Современный синтаксис (Docker Compose V2, встроен в Docker Desktop)
docker compose up --build

# Или старый синтаксис (если установлен docker-compose отдельно)
docker-compose up --build
```

Приложение будет доступно по адресу: http://localhost:3000

Остановка приложения:

```bash
docker compose down
# или
docker-compose down
```

## Setup

Make sure to install dependencies:

```bash
# npm
npm install

# pnpm
pnpm install

# yarn
yarn install

# bun
bun install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev

# pnpm
pnpm dev

# yarn
yarn dev

# bun
bun run dev
```

## Production

Build the application for production:

```bash
# npm
npm run build

# pnpm
pnpm build

# yarn
yarn build

# bun
bun run build
```

Locally preview production build:

```bash
# npm
npm run preview

# pnpm
pnpm preview

# yarn
yarn preview

# bun
bun run preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.
