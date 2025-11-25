# Инструкция по развертыванию Notes App

## Быстрый старт с Docker

### Требования

- Docker
- Docker Compose

### Запуск приложения

1. Клонируйте репозиторий или перейдите в директорию проекта:

```bash
cd todos
```

2. Запустите приложение с помощью Docker Compose:

```bash
docker-compose up
```

Приложение будет доступно по адресу: **http://localhost:3000**

### Остановка приложения

Нажмите `Ctrl+C` в терминале или выполните:

```bash
docker-compose down
```

### Пересборка после изменений

Если вы внесли изменения в код:

```bash
docker-compose up --build
```

## Локальная разработка (без Docker)

### Требования

- Node.js 20+
- Yarn

### Установка и запуск

1. Установите зависимости:

```bash
yarn install
```

2. Запустите dev-сервер:

```bash
yarn dev
```

Приложение будет доступно по адресу: **http://localhost:3000**

### Сборка для production

```bash
yarn build
```

### Запуск production версии локально

```bash
yarn preview
```

## Структура проекта

- `app/` - исходный код приложения
  - `components/` - переиспользуемые компоненты
  - `pages/` - страницы приложения
  - `stores/` - Pinia хранилища
  - `types/` - TypeScript типы
- `Dockerfile` - конфигурация Docker
- `docker-compose.yaml` - конфигурация Docker Compose

## Функционал

✅ Создание, редактирование и удаление заметок  
✅ Управление списком задач  
✅ Undo/Redo (Ctrl+Z / Ctrl+Shift+Z)  
✅ Синхронизация с localStorage  
✅ Модальные окна для подтверждений  
✅ Адаптивный дизайн

## Технологии

- Nuxt 3
- Vue 3 (Composition API)
- TypeScript
- Pinia
- SCSS
- Docker
