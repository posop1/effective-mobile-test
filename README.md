# User Service

REST API на `Express + TypeScript + Prisma + MySQL` для работы с пользователями.

## Что реализовано

- регистрация
- авторизация по bearer token
- получение пользователя по `id` для самого пользователя или `admin`
- список пользователей только для `admin`
- блокировка пользователя самим собой или администратором

## Структура

```text
src/
  config/         переменные окружения
  lib/            Prisma client
  middleware/     auth, права доступа, обработка ошибок
  modules/
    auth/         регистрация и логин
    users/        чтение пользователей и блокировка
  shared/         ошибки и утилиты
prisma/
  schema.prisma   схема БД
  migrations/     SQL-миграции
  seed.ts         создание администратора
prisma.config.ts  конфигурация Prisma 7
```

## Локальный запуск

1. Установить зависимости:

   ```bash
   npm install
   ```

2. Поднять MySQL для разработки:

   ```bash
   docker compose -f docker-compose.dev.yml up -d --wait
   ```

3. Создать `.env` на основе `.env.example`.

4. Если база уже поднималась раньше, пересоздать volume, чтобы init-скрипт создал shadow database:

   ```bash
   docker compose -f docker-compose.dev.yml down -v
   docker compose -f docker-compose.dev.yml up -d --wait
   ```

5. Сгенерировать Prisma client и применить миграции:

   ```bash
   npm run prisma:generate
   npm run prisma:migrate
   ```

6. Создать администратора:

   ```bash
   npm run db:seed
   ```

7. Запустить сервис:

   ```bash
   npm run dev
   ```

Администратор создается из значений `ADMIN_*` в `.env`.

## Docker Compose

Только база для dev:

```bash
docker compose -f docker-compose.dev.yml up -d --wait
```

Полный запуск приложения:

```bash
docker compose up --build --wait
```

Для `prisma migrate dev` используется отдельная база `user_service_shadow`. Это нужно для dev-миграций Prisma.

## Endpoint-ы

### `POST /api/auth/register`

```json
{
  "fullName": "Иван Иванов",
  "birthDate": "1998-07-15",
  "email": "ivan@example.com",
  "password": "StrongPass123"
}
```

### `POST /api/auth/login`

```json
{
  "email": "ivan@example.com",
  "password": "StrongPass123"
}
```

Пример ответа:

```json
{
  "accessToken": "bearer-token",
  "expiresAt": "2026-04-24T10:00:00.000Z",
  "user": {
    "id": "clx...",
    "fullName": "Иван Иванов",
    "birthDate": "1998-07-15",
    "email": "ivan@example.com",
    "role": "user",
    "isActive": true,
    "createdAt": "2026-04-24T09:00:00.000Z",
    "updatedAt": "2026-04-24T09:00:00.000Z"
  }
}
```

### `GET /api/users/:id`

Требует заголовок `Authorization: Bearer <token>`.

### `GET /api/users`

Доступно только пользователю с ролью `admin`.

### `PATCH /api/users/:id/block`

Доступно администратору или владельцу записи. После блокировки все активные сессии пользователя удаляются.
