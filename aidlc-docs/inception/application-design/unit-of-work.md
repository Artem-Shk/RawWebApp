# Unit of Work — Dashboard Application

## Unit Definition

| Attribute | Value |
|-----------|--------|
| **Unit Name** | Dashboard Application |
| **Type** | Single full-stack application (frontend + backend) |
| **Deployment** | Single process / two processes locally (dev: Vite + API server) |

## Responsibilities

- **Frontend**: React SPA; отображение графиков (line, bar, pie/doughnut); запрос данных с API; индикация загрузки и ошибок.
- **Backend**: Минимальный REST API; эндпоинты возвращают JSON для графиков (временные ряды, категории, доли).

## Code Organization (Greenfield)

Структура в корне репозитория (`g:\DashBoard`):

- **Frontend**: `src/` — React (Vite), компоненты, запросы к API, типы.
- **Backend**: `server/` — минимальный HTTP-сервер (Node/Express), отдающий JSON.
- **Config**: `vite.config.ts`, `package.json` в корне; переменные окружения для base URL API (например `VITE_API_URL`).
- **Tests**: `tests/` или тесты рядом с модулями (по необходимости в Build and Test).
- **Documentation**: только в `aidlc-docs/`; README в корне с инструкциями запуска.

Код приложения **только в корне**, не в `aidlc-docs/`.
