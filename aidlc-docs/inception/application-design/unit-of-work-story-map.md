# Unit of Work — Story Map

User Stories этап был пропущен. Ниже сопоставление **требований** с юнитом.

## Requirements → Unit Mapping

| Requirement | Unit | Notes |
|-------------|------|--------|
| FR1 Frontend — React SPA | Dashboard Application | Главный экран — Dashboard с визуализациями |
| FR2 Графики/чарты (line, bar, pie) | Dashboard Application | Данные с API |
| FR3 Backend API (минимальный) | Dashboard Application | REST, JSON |
| FR4 Интеграция Frontend — Backend | Dashboard Application | Base URL, загрузка/ошибки |
| FR5 Без аутентификации | Dashboard Application | Открытый доступ |
| NFR1 Локальный запуск | Dashboard Application | npm run dev и т.п. |
| NFR2 Стек React + чарты + backend | Dashboard Application | — |
| NFR3 README, структура кода | Dashboard Application | — |

Все требования реализуются одним юнитом **Dashboard Application**.
