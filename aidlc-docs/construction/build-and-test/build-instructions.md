# Build Instructions — Dashboard Application

## Установка зависимостей

```bash
npm install
```

## Режим разработки

Запуск фронтенда и API одним скриптом:

```bash
npm run dev
```

Открыть в браузере: http://localhost:5173

## Сборка для продакшена

Сборка только фронтенда (статический вывод в `dist/`):

```bash
npm run build
```

Просмотр собранного фронтенда (API при этом должен быть запущен отдельно, если нужны данные):

```bash
npm run preview
```

## Запуск только API

```bash
npm run server
```

Сервер слушает порт 3001. Эндпоинты: `GET /api/line`, `GET /api/bar`, `GET /api/pie`.
