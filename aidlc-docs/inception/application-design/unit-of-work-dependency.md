# Unit of Work — Dependency Matrix

## Units

| Unit | Description |
|------|-------------|
| Dashboard Application | React SPA + minimal backend API |

## Dependency Matrix

Один юнит — внешних зависимостей между юнитами нет.

| Unit | Depends On | Consumed By |
|------|------------|-------------|
| Dashboard Application | — | — |

## Interface Notes

- Frontend зависит от контракта Backend API (REST, JSON). Контракт описан в коде (эндпоинты и форматы ответов).
