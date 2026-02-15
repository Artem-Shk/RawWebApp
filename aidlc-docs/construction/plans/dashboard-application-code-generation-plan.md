# Code Generation Plan — Dashboard Application

## Unit Context
- **Unit**: Dashboard Application (frontend + backend)
- **Requirements**: FR1–FR5, NFR1–NFR3 (см. requirements.md)
- **Dependencies**: нет других юнитов

## Code Location
- **Workspace root**: g:\DashBoard
- **Application code**: корень (src/, server/, config files)
- **Documentation**: aidlc-docs/construction/dashboard-application/code/ (только markdown)

## Steps

- [x] **Step 1** — Project setup: package.json, vite.config.ts, tsconfig, index.html, env (VITE_API_URL)
- [x] **Step 2** — Backend: server/index.js (Express), эндпоинты JSON для line/bar/pie данных
- [x] **Step 3** — Frontend entry: main.tsx, App.tsx, базовые стили
- [x] **Step 4** — API client: fetch helpers, types for chart data
- [x] **Step 5** — Dashboard page: layout, loading/error states, data-testid where needed
- [x] **Step 6** — Charts: Line, Bar, Pie components using Recharts, data from API
- [x] **Step 7** — README: install, scripts (dev = client + server), env
- [x] **Step 8** — Build and test summary doc (build-and-test instructions)
