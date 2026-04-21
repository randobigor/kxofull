# KXO — Бэкенд

REST API для фронтенда KXO. Часть монорепо — см. корневой `CLAUDE.md`.

## Стек

- **Java 17**
- **Spring Boot 4.0.5**
- **Spring Data JPA** (Hibernate) — ORM
- **Spring Security** — аутентификация и авторизация
- **PostgreSQL** — база данных
- **Liquibase** — миграции (`src/main/resources/db/changelog/`)
- **Lombok** — сокращение шаблонного кода
- **jjwt** — JWT-токены
- **Maven** (обёртка `mvnw`)

## Запуск

```bash
./mvnw spring-boot:run    # → http://localhost:8080
./mvnw test               # тесты
./mvnw package            # сборка JAR в target/
```

## Структура пакетов

```
com.kxo.backend/
├── config/          — SecurityConfig, DataInitializer
├── controller/      — AuthController, MeController
├── service/         — AuthService
├── repository/      — UserRepository, EmployeeRepository, ClientRepository, PasswordResetTokenRepository
├── model/           — User, Employee, Client, PasswordResetToken
│   └── enums/       — UserRole, ClientStatusType
├── dto/
│   ├── request/     — LoginRequest, ForgotPasswordRequest, ResetPasswordRequest, ChangePasswordRequest
│   └── response/    — LoginResponse, MeResponse, InfoRow, ErrorResponse
├── security/        — JwtUtil, JwtAuthFilter, UserDetailsServiceImpl
└── exception/       — ApiException, GlobalExceptionHandler
```

## Архитектурный паттерн

```
Controller → Service → Repository → БД
               ↕
             DTO (вход/выход)
```

- **Controller** — валидирует вход (`@Valid`), вызывает сервис, возвращает DTO
- **Service** — бизнес-логика, транзакционные границы (`@Transactional`)
- **Repository** — JPA-интерфейсы
- **Model** — JPA-маппинг таблиц БД (без суффикса)
- **DTO** — Java `record` для неизменяемости

## Конфигурация (`application.properties`)

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/kxo
spring.datasource.username=postgres
spring.datasource.password=postgres
spring.jpa.hibernate.ddl-auto=validate
spring.liquibase.change-log=classpath:db/changelog/db.changelog-master.xml
jwt.secret=404E635266556A586E3272357538782F413F4428472B4B6250645367566B5970
jwt.expiration-ms=86400000   # 24 часа
```

`jwt.secret` — hex-строка 256 бит (64 hex-символа). `JwtUtil.getSigningKey()` парсит через `HexFormat.of().parseHex(secret)`.

## Тестовый пользователь

`DataInitializer` создаёт при пустой БД:
```
Email:    admin@762.ru
Пароль:   Test1234!
Роль:     INSTRUCTOR
```

---

## Схема базы данных

Миграции — Liquibase, файлы в `db/changelog/migrations/`.

### employees
| Колонка          | Тип           | Описание                        |
|------------------|---------------|---------------------------------|
| id               | BIGSERIAL PK  |                                 |
| first_name       | VARCHAR(100)  | NOT NULL                        |
| last_name        | VARCHAR(100)  | NOT NULL                        |
| middle_name      | VARCHAR(100)  | nullable                        |
| position         | VARCHAR(200)  | nullable                        |
| phone            | VARCHAR(50)   | nullable                        |
| email            | VARCHAR(255)  | nullable, unique (partial index)|
| telegram_tag     | VARCHAR(100)  | nullable                        |
| personal_number  | VARCHAR(100)  | nullable, unique (partial index)|
| is_active        | BOOLEAN       | NOT NULL DEFAULT TRUE           |
| created_at       | TIMESTAMP     | NOT NULL DEFAULT now()          |

### clients
| Колонка          | Тип           | Описание                        |
|------------------|---------------|---------------------------------|
| id               | BIGSERIAL PK  |                                 |
| first_name       | VARCHAR(100)  | NOT NULL                        |
| last_name        | VARCHAR(100)  | NOT NULL                        |
| middle_name      | VARCHAR(100)  | nullable                        |
| birth_date       | DATE          | nullable                        |
| phone            | VARCHAR(50)   | nullable                        |
| email            | VARCHAR(255)  | nullable                        |
| telegram_tag     | VARCHAR(100)  | nullable                        |
| personal_number  | VARCHAR(100)  | nullable                        |
| is_active        | BOOLEAN       | NOT NULL DEFAULT TRUE           |
| registered_at    | TIMESTAMP     | NOT NULL DEFAULT now()          |
| created_at       | TIMESTAMP     | NOT NULL DEFAULT now()          |
| updated_at       | TIMESTAMP     | NOT NULL DEFAULT now()          |

### client_statuses
| Колонка   | Тип          | Описание                            |
|-----------|--------------|-------------------------------------|
| client_id | BIGINT FK    | → clients.id ON DELETE CASCADE      |
| status    | VARCHAR(50)  | имя enum: NEW, VIP, REGULAR, etc.   |
PK: (client_id, status)

### users
| Колонка       | Тип           | Описание                            |
|---------------|---------------|-------------------------------------|
| id            | BIGSERIAL PK  |                                     |
| email         | VARCHAR(255)  | NOT NULL UNIQUE                     |
| password_hash | VARCHAR(255)  | NOT NULL (BCrypt)                   |
| role          | VARCHAR(50)   | NOT NULL (ADMIN / INSTRUCTOR / KHO) |
| employee_id   | BIGINT FK     | → employees.id, UNIQUE (1:1)        |
| is_active     | BOOLEAN       | NOT NULL DEFAULT TRUE               |
| created_at    | TIMESTAMP     | NOT NULL DEFAULT now()              |

### password_reset_tokens
| Колонка    | Тип           | Описание                            |
|------------|---------------|-------------------------------------|
| id         | BIGSERIAL PK  |                                     |
| user_id    | BIGINT FK     | → users.id ON DELETE CASCADE        |
| token      | VARCHAR(255)  | NOT NULL UNIQUE (UUID)              |
| expires_at | TIMESTAMP     | NOT NULL (+1 час от создания)       |
| used       | BOOLEAN       | NOT NULL DEFAULT FALSE              |
| created_at | TIMESTAMP     | NOT NULL DEFAULT now()              |

---

## Реализованные API-эндпоинты

Все публичные маршруты: `POST /api/auth/**`. Всё остальное требует `Authorization: Bearer <token>`.

### POST /api/auth/login
```json
// Запрос
{ "email": "admin@762.ru", "password": "Test1234!" }

// Ответ 200
{ "token": "eyJ...", "user": { "id": 1, "name": "Рахманов Игорь Вадимович", "email": "admin@762.ru", "role": "Инструктор" } }

// Ответ 401
{ "status": 401, "error": "Unauthorized", "message": "Неверный email или пароль", ... }
```
`role` в ответе — displayName из `UserRole` enum, не имя константы.

### POST /api/auth/forgot-password
```json
// Запрос
{ "email": "admin@762.ru" }
// Ответ 200 (всегда, чтобы не раскрывать список email)
```
Токен сохраняется в `password_reset_tokens`. Email НЕ отправляется (emailService не реализован) — токен виден в логах сервера.

### POST /api/auth/reset-password
```json
// Запрос
{ "token": "uuid-из-ссылки", "password": "новый", "confirm": "новый" }
// Ответ 200 или 400 (токен недействителен / истёк / пароли не совпадают)
```

### GET /api/me
```json
// Ответ 200
{ "id": 1, "name": "Рахманов Игорь Вадимович", "email": "admin@762.ru", "role": "Инструктор", "initials": "РИ", "rows": [...] }
```

### POST /api/me/password
```json
// Запрос
{ "current": "старый", "next": "новый", "confirm": "новый" }
// Ответ 200 или 400
```

---

## Авторизация (JWT)

1. `POST /api/auth/login` → `{ token, user }`
2. Все запросы: `Authorization: Bearer <token>`
3. `JwtAuthFilter` (extends `OncePerRequestFilter`) валидирует токен на каждом запросе
4. Срок токена: 24 часа (`jwt.expiration-ms=86400000`)
5. `JwtUtil.isTokenValid()` глотает все исключения и возвращает `false` при невалидном токене

---

## Формат ошибок

`GlobalExceptionHandler` (@RestControllerAdvice) возвращает единый формат:
```json
{
  "status": 400,
  "error": "Bad Request",
  "message": "Понятное сообщение на русском языке",
  "path": "/api/resource",
  "timestamp": "2025-01-15T09:00:00Z"
}
```

Бросать ошибки через `ApiException`:
```java
throw new ApiException(HttpStatus.NOT_FOUND, "Пользователь не найден");
```

---

## CORS

Разрешён только `http://localhost:5173` (фронтенд dev-сервер). Конфиг в `SecurityConfig.corsConfigurationSource()`.
В продакшне заменить на реальный домен.

---

## Соглашения об именовании

**Java:**
- Классы: PascalCase (`AuthController`, `AuthService`, `UserRepository`)
- Методы/поля: camelCase (`findByEmail`, `changePassword`)
- Константы: UPPER_SNAKE_CASE
- DTO: суффиксы `Request` / `Response`, предпочтительно `record`
- Сущности: без суффикса (`Employee`, `Client`, `User`)

**База данных:**
- Таблицы: snake_case, множественное число (`employees`, `users`)
- Колонки: snake_case (`created_at`, `password_hash`)
- PK: `id` (bigserial)
- FK: `{entity}_id`

---

## Добавление нового ресурса (чеклист)

1. Миграция Liquibase в `db/changelog/migrations/NNN_create_X.sql`
2. Зарегистрировать в `db.changelog-master.xml`
3. Сущность `@Entity` в `model/`
4. Репозиторий `extends JpaRepository` в `repository/`
5. DTO `record` в `dto/request/` и `dto/response/`
6. Сервис `@Service @Transactional` в `service/`
7. Контроллер `@RestController @RequestMapping("/api/...")` в `controller/`
8. Публичные маршруты добавить в `SecurityConfig.filterChain()`

---

## TBD

- Роли и матрица доступа: `ROLE_ADMIN`, `ROLE_INSTRUCTOR`, `ROLE_KHO`
- Эндпоинты сотрудников: `GET /api/employees`, `GET /api/employees/{id}`
- Эндпоинты клиентов: `GET /api/clients`, `GET /api/clients/{id}`
- Эндпоинты КХО: журнал выдачи/возврата
- Пагинация списковых эндпоинтов
- Email-сервис (сброс пароля)
