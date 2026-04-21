# KXO — Фронтенд

React SPA для внутреннего ЛК сотрудника КХО. Часть монорепо — см. корневой `CLAUDE.md`.

## Стек

- **Vite 8** + **React 19** + **TypeScript 6** (strict, `verbatimModuleSyntax: true` — импорты типов через `import type`)
- **shadcn/ui** (preset Nova, base Radix) — UI-компоненты копируются в `src/components/ui/`, не тянутся из node_modules
- **Radix UI** — примитивы a11y (импорт через единый пакет `radix-ui`)
- **Tailwind CSS v4** (через `@tailwindcss/vite`, CSS-first конфиг в `src/index.css`)
- **tw-animate-css** — анимации
- **Lucide React** — иконки
- **React Router v7** — роутинг
- **react-hook-form v7** + **zod v4** + `@hookform/resolvers v5` — формы и валидация
- **Geist Variable** — основной шрифт (через `@fontsource-variable/geist`)

Alias: `@/*` → `src/*`.

## Дизайн-система

Источник токенов — Figma `762-ЛК`, fileKey `0diHL270RIfl2fSY71Y1jp`.

- **UI-Kit**: node `22:23` — типографика, Header, Statuses (чипы клиентов)
- **КХО (раздел 7)**: node `2265:222` — экраны расписания, выдачи/возврата оружия

Primary из Figma — `#006fee` (синий). Переопределён в `src/index.css` через `--primary` и `--ring`.

## Структура

```
src/
  main.tsx              — корень + BrowserRouter + AuthProvider
  App.tsx               — Routes (публичные + ProtectedRoute)
  index.css             — @import tailwindcss, tw-animate-css, shadcn theme, Geist
  lib/
    utils.ts            — cn() = clsx + tailwind-merge
    api.ts              — HTTP-клиент (fetch + JWT-заголовок + ErrorResponse)
  context/
    AuthContext.tsx      — AuthProvider, useAuth(), хранение token/user в localStorage
  components/
    ui/                 — shadcn-компоненты (button, input, label, table)
    Layout.tsx          — Header + <Outlet />
    Header.tsx          — навигация, ссылка на /me
    ProtectedRoute.tsx  — редирект на /login если нет токена
    DateHourPanel.tsx   — панель выбора даты/часа
    KhoTable.tsx        — таблица журнала КХО
    StatusChip.tsx      — чипы статусов клиента
  pages/
    LoginPage.tsx       — /login (email + пароль → POST /api/auth/login)
    ForgotPasswordPage  — /forgot-password (POST /api/auth/forgot-password)
    ResetPasswordPage   — /reset-password?token=... (POST /api/auth/reset-password)
    MyProfilePage.tsx   — /me
    EmployeeProfilePage — /employees/:id (mock-данные, TODO: GET /api/employees/{id})
    ClientProfilePage   — /clients/:id (mock-данные, TODO: GET /api/clients/{id})
    KhoPage.tsx         — /kho (mock-данные, TODO: GET /api/kho/schedule)
    PlaceholderPage.tsx — заглушка для нереализованных разделов
```

## Роутинг и авторизация

```
/login              — публичный
/forgot-password    — публичный
/reset-password     — публичный (читает ?token= из URL)
/* остальное */     — обёрнуто в ProtectedRoute → редирект на /login если нет токена
  /                 → redirect → /employees/1
  /kho
  /clients/:id
  /employees/:id
  /me
  /schedule, /reports, /references — PlaceholderPage
```

`ProtectedRoute` проверяет `token` из `AuthContext`. `AuthContext` инициализируется из `localStorage` при монтировании.

## HTTP-клиент (`src/lib/api.ts`)

```ts
import { api, HttpError } from '@/lib/api'

// GET
const data = await api.get<ResponseType>('/api/resource')

// POST
const data = await api.post<ResponseType>('/api/resource', body)
```

- Автоматически добавляет `Authorization: Bearer <token>` если токен есть в `localStorage`
- При ошибке бросает `HttpError` с полями `status: number` и `message: string`
- `message` берётся из поля `message` в теле ответа (формат ошибок API)

Паттерн обработки ошибок:
```ts
try {
  const data = await api.post<T>('/api/...', body)
  // success
} catch (err) {
  const message = err instanceof HttpError ? err.message : 'Произошла ошибка.'
  setError('root', { message })
}
```

## Авторизация (`src/context/AuthContext.tsx`)

```ts
const { user, token, login, logout } = useAuth()
```

- `login(token, user)` — сохраняет в `localStorage` и обновляет состояние
- `logout()` — очищает `localStorage` и состояние
- `user: AuthUser | null` — `{ id, name, email, role }`

## Команды

```bash
npm run dev      # vite dev server → http://localhost:5173
npm run build    # tsc -b && vite build
npm run lint     # eslint
```

## Важно для Claude

- **shadcn/ui — не библиотека.** Компоненты живут в `src/components/ui/` как обычный код. Обновления — `npx shadcn@latest add <name>` перезаписывает.
- **Tailwind v4 CSS-first.** Нет `tailwind.config.js`. Вся конфигурация — в `src/index.css` через `@import`, `@theme inline`, CSS-переменные.
- **TS strict.** `import type { ... }` обязателен для type-only импортов. `erasableSyntaxOnly: true` — нельзя использовать `public readonly` в конструкторе (parameter properties).
- **Цвета shadcn** через CSS-переменные: `bg-primary`, `text-destructive`, `border-border`, `text-muted-foreground` и т.д.
- **react-hook-form**: спред `{...register('name')}` работает напрямую со shadcn `Input`. `Controller` нужен только для компонентов без нативного value/onChange (Select, Checkbox, DatePicker).
- **Примитивы Radix** через единый пакет `radix-ui`: `import { Slot, Label as LabelPrimitive } from "radix-ui"`.
- **Тестовые данные**: `admin@762.ru` / `Test1234!` (создаётся `DataInitializer` при пустой БД).
