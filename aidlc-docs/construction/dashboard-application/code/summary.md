# Code Summary — Dashboard Application

## Структура (корень репозитория)

- **src/** — React SPA (Vite + TypeScript)
  - `main.tsx`, `App.tsx`, `index.css`
  - `api/client.ts` — запросы к API
  - `types/chart.ts` — типы данных графиков
  - `pages/Dashboard.tsx` — главная страница, загрузка данных и отображение графиков
  - `components/LineChart.tsx`, `BarChart.tsx`, `PieChart.tsx` — компоненты на Recharts
- **server/** — минимальный Express API
  - `server/index.js` — эндпоинты `/api/line`, `/api/bar`, `/api/pie` (JSON)
- **Конфиг**: `package.json`, `vite.config.ts`, `tsconfig.json`, `index.html`
- **Документация**: `README.md` (запуск, скрипты, env)

## Реализованные требования

- FR1: React SPA, главный экран — Dashboard  
- FR2: линейный, столбчатый и круговой графики (Recharts)  
- FR3: backend в том же репозитории, REST/JSON  
- FR4: запросы с фронта к API, индикация загрузки и ошибок  
- FR5: без аутентификации  
- NFR1: локальный запуск через `npm run dev`  
- NFR2: React, TypeScript, Recharts, Express  
- NFR3: структура папок, README с инструкциями  

## Тестовые идентификаторы (data-testid)

- `dashboard` — контейнер дашборда  
- `dashboard-loading` — состояние загрузки  
- `dashboard-error` — сообщение об ошибке  
- `dashboard-line-chart`, `dashboard-bar-chart`, `dashboard-pie-chart` — блоки с графиками  
- `line-chart`, `bar-chart`, `pie-chart` — обёртки компонентов графиков  
