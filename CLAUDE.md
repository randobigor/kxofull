# KXO — Комната хранения оружия (монорепо)

Внутренняя веб-система для учёта и выдачи оружия в стрелковом клубе «762». Десктопный ЛК сотрудника КХО.

## Структура монорепо

```
kxo/
├── frontend/    # React 19 + TypeScript 6 (Vite, SPA)
└── backend/     # Spring Boot 4 + Java 17 (REST API)
```

Каждый подпроект самодостаточен — у него свой `package.json` / `pom.xml` и свой `CLAUDE.md`. Перед работой в подпроекте **читай его `CLAUDE.md`**.

## Что делает система

КХО = «Комната хранения оружия». Дашборд для сотрудников стрельбища:

- **КХО** — журнал выдачи и возврата оружия по дате/часу
- **Клиенты** — профили клиентов и управление статусами
- **Сотрудники** — профили сотрудников
- **Расписание** — расписание стрельб
- **Отчёты** — отчётность
- **Справочники** — справочные данные

Пользователи: сотрудники КХО (инструкторы, операторы).

## Связь фронтенда и бэкенда

- Фронтенд — чистый SPA без SSR. Все данные приходят из REST API бэкенда.
- Все запросы идут на `VITE_API_BASE_URL` (по умолчанию `http://localhost:8080`).
- Все эндпоинты бэкенда начинаются с `/api/`.
- Авторизация: JWT Bearer-токен. Фронтенд хранит токен в `localStorage` и передаёт `Authorization: Bearer <token>` в каждом аутентифицированном запросе через `src/lib/api.ts`.
- Контракт API (форматы запросов и ответов) определяется на основе кода фронтенда — он источник правды.

## Запуск проекта

### Фронтенд
```bash
cd frontend
npm install
npm run dev        # → http://localhost:5173
npm run build      # production-сборка → dist/
npm run lint       # ESLint
```

### Бэкенд
```bash
cd backend
./mvnw spring-boot:run    # → http://localhost:8080
./mvnw test               # тесты
./mvnw package            # сборка JAR
```

## Порты

| Сервис             | Порт | Примечание                    |
|--------------------|------|-------------------------------|
| Фронтенд (Vite)    | 5173 | Dev-сервер                    |
| Бэкенд (Spring)    | 8080 | Spring Boot по умолчанию      |
| PostgreSQL         | 5432 | Стандартный порт PostgreSQL   |

## Переменные окружения

### Фронтенд (`frontend/.env`) — файл создан
```
VITE_API_BASE_URL=http://localhost:8080
```

### Бэкенд (`backend/src/main/resources/application.properties`) — конфиг в репо
```
spring.datasource.url=jdbc:postgresql://localhost:5432/kxo
spring.datasource.username=postgres
spring.datasource.password=postgres
jwt.secret=404E635266556A586E3272357538782F413F4428472B4B6250645367566B5970
jwt.expiration-ms=86400000
```

## Статус реализации

### Реализовано
- Авторизация (login, forgot-password, reset-password) — фронтенд + бэкенд
- JWT-фильтр, SecurityConfig, ProtectedRoute
- Профиль сотрудника (mock-данные на фронтенде)
- Профиль клиента (mock-данные на фронтенде)
- КХО-страница (mock-данные на фронтенде)
- Header, Layout, StatusChip, DateHourPanel
- DB-схема: employees, clients, client_statuses, users, password_reset_tokens (Liquibase)
- DataInitializer: тестовый пользователь `admin@762.ru` / `Test1234!`

### TODO
- Подключить EmployeeProfilePage к `GET /api/employees/{id}`
- Подключить ClientProfilePage к `GET /api/clients/{id}`
- Реализовать эндпоинты и страницы: Расписание, КХО (журнал), Клиенты (список), Сотрудники (список), Справочники, Отчёты
- Email-сервис для отправки ссылки сброса пароля (сейчас токен только в БД и логах)
- Logout на фронтенде

## Общие соглашения

### Язык
- **UI-текст**: русский (кириллица) — лейблы, сообщения, заголовки страниц
- **Код**: английский — переменные, функции, классы, имена файлов
- **Комментарии**: допустимы на обоих языках

### Именование в API
- Ресурсы: kebab-case (`/api/weapon-issues`, `/api/clients`)
- Параметры пути: camelCase в Spring (`{clientId}`), совпадают с параметрами роутов фронтенда (`:id`)
- Ключи JSON: **camelCase** во всех запросах и ответах
- Без завершающего слеша

### Даты и время
- Формат ISO 8601: `"2025-01-15"` (дата), `"09:00"` (время), `"2025-01-15T09:00:00Z"` (дата+время)

### Формат ошибок API
```json
{
  "status": 400,
  "error": "Bad Request",
  "message": "Понятное сообщение на русском языке",
  "path": "/api/resource",
  "timestamp": "2025-01-15T09:00:00Z"
}
```

## Стек технологий

| Слой                  | Технология                            |
|-----------------------|---------------------------------------|
| Фронтенд (фреймворк)  | React 19 + TypeScript 6               |
| Фронтенд (сборка)     | Vite 8                                |
| Фронтенд (стили)      | Tailwind CSS v4 (CSS-first)           |
| Фронтенд (UI)         | shadcn/ui (пресет Radix Nova)         |
| Фронтенд (формы)      | react-hook-form v7 + zod v4           |
| Фронтенд (роутинг)    | React Router v7                       |
| Бэкенд (фреймворк)    | Spring Boot 4.0.5                     |
| Бэкенд (язык)         | Java 17                               |
| База данных           | PostgreSQL                            |
| ORM                   | Spring Data JPA (Hibernate)           |
| Миграции БД           | Liquibase                             |
| Утилиты бэкенда       | Lombok                                |
| Авторизация           | JWT Bearer-токен (jjwt)               |

## Дизайн-система
- Источник: Figma **762-ЛК** — fileKey `0diHL270RIfl2fSY71Y1jp`
- UI Kit: нода `22:23` (Header, чипы статусов)
- Экраны КХО: нода `2265:222` (расписание, выдача/возврат)
- Основной цвет: `#006fee`
