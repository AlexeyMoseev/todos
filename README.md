# Notes App - SPA приложение для заметок

Приложение для управления заметками с todo-списками, реализованное на Nuxt 4 с использованием Composition API.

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

- **Nuxt 4** - Vue.js фреймворк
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

## Локальная разработка (без Docker)

### Требования

- Node.js 20+
- Yarn (или другой менеджер пакетов)

### Установка зависимостей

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

## Разработка

Запуск dev-сервера на `http://localhost:3000`:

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

Сборка приложения для production:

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

Локальный предпросмотр production сборки:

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

Дополнительную информацию смотрите в [документации по развертыванию](https://nuxt.com/docs/getting-started/deployment).

## Структура проекта

```
todos/
├── app/                          # Исходный код приложения
│   ├── app.vue                   # Корневой компонент
│   ├── assets/                   # Ресурсы (стили, изображения)
│   │   └── styles/
│   │       └── main.css          # Глобальные стили
│   ├── components/               # Переиспользуемые компоненты
│   │   ├── NoteCard.vue          # Карточка заметки
│   │   ├── TodoItemComponent.vue # Элемент списка задач
│   │   ├── UiButton.vue          # UI кнопка
│   │   └── UiModal.vue           # Модальное окно
│   ├── composables/              # Composable функции
│   │   ├── useBodyScrollLock.ts  # Блокировка скролла
│   │   └── useKeyboardShortcuts.ts # Горячие клавиши
│   ├── pages/                    # Страницы приложения
│   │   ├── index.vue             # Главная страница (список заметок)
│   │   └── note/
│   │       └── [id].vue          # Страница редактирования заметки
│   ├── stores/                   # Pinia хранилища
│   │   └── notes.ts              # Store для управления заметками
│   ├── types/                    # TypeScript типы
│   │   └── index.ts              # Определения типов
│   └── utils/                    # Утилиты
│       ├── formatDate.ts         # Форматирование дат
│       └── validation.ts         # Валидация данных
├── public/                       # Статические файлы
│   └── robots.txt
├── docker-compose.yaml           # Конфигурация Docker Compose
├── Dockerfile                    # Конфигурация Docker образа
├── nuxt.config.ts                # Конфигурация Nuxt
├── tsconfig.json                 # Конфигурация TypeScript
├── eslint.config.mjs             # Конфигурация ESLint
├── package.json                  # Зависимости проекта
└── README.md                     # Документация
```
