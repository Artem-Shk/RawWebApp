# Dashboard

Простой Dashboard на React с графиками (линейный, столбчатый, круговой). Данные приходят с минимального backend API в том же репозитории.

## Требования

- Node.js 18+

## Установка

```bash
npm install
```

## Запуск

Одной командой поднимаются и API-сервер, и фронтенд:

```bash
npm run dev
```

- **Frontend**: http://localhost:5173  
- **API**: http://localhost:3001 (проксируется через Vite по пути `/api`)

## Скрипты

| Команда    | Описание                          |
|-----------|------------------------------------|
| `npm run dev`   | Запуск API + фронтенд (режим разработки) |
| `npm run client`| Только фронтенд (Vite)             |
| `npm run server`| Только API-сервер                  |
| `npm run build` | Сборка фронтенда для продакшена    |
| `npm run preview` | Просмотр собранного фронтенда   |

## Переменные окружения

Опционально в `.env` можно задать:

- `VITE_API_URL` — базовый URL API. По умолчанию используется прокси Vite (`/api` → `http://localhost:3001`).

## Стек

- **Frontend**: React 18, TypeScript, Vite, Recharts  
- **Backend**: Node.js, Express (REST, JSON)
