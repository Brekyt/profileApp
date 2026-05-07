# Profile App

Учебный проект — страница профиля пользователя с лентой постов.

**Стек:** NestJS · PostgreSQL · Sequelize · JWT · React · Redux Toolkit · Ant Design · Docker

---

## Структура проекта

```
profile-app/
├── backend/          # NestJS API (порт 3001)
├── frontend/         # React + Vite (порт 5173)
└── docker-compose.yml
```

---

## Требования

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (для базы данных и бэкенда)
- Node.js 20+ (для фронтенда)

---

## Запуск проекта

### 1. Клонировать репозиторий

```bash
git clone <url>
cd profile-app
```

### 2. Создать файл с переменными окружения

```bash
cp backend/.env.example backend/.env
```

При необходимости отредактируй `backend/.env` (секреты JWT, порты).

### 3. Запустить базу данных и бэкенд через Docker

```bash
docker compose up -d
```

Это запустит два контейнера:
- **postgres** — база данных на порту `5433`
- **backend** — NestJS API на порту `3001`

Таблицы создаются автоматически при первом запуске (Sequelize `sync`).

### 4. Запустить фронтенд локально

```bash
cd frontend
npm install
npm run dev
```

Открой [http://localhost:5173](http://localhost:5173)

---

## Полезные команды

| Команда | Описание |
|---|---|
| `docker compose up -d` | Запустить контейнеры в фоне |
| `docker compose down` | Остановить контейнеры (данные сохранятся) |
| `docker compose down -v` | Остановить и удалить все данные БД |
| `docker compose logs -f backend` | Следить за логами бэкенда |
| `docker compose build` | Пересобрать образ бэкенда |

---

## API

Базовый URL: `http://localhost:3001`

| Метод | Путь | Описание |
|---|---|---|
| POST | `/auth/register` | Регистрация |
| POST | `/auth/login` | Вход |
| POST | `/auth/refresh` | Обновление токена |
| POST | `/auth/logout` | Выход |
| GET | `/users/profile` | Получить профиль |
| PUT | `/users/profile` | Обновить профиль |
| PATCH | `/users/avatar` | Загрузить аватар |
| GET | `/posts` | Список постов (пагинация, сортировка) |
| POST | `/posts` | Создать пост |
| PUT | `/posts/:id` | Редактировать пост |
| DELETE | `/posts/:id` | Удалить пост |

Все маршруты кроме `/auth/*` требуют заголовок `Authorization: Bearer <token>`.

---

## Переменные окружения

Пример находится в [backend/.env.example](backend/.env.example).

| Переменная | Описание |
|---|---|
| `DB_HOST` | Хост базы данных |
| `DB_PORT` | Порт базы данных |
| `DB_USER` | Пользователь БД |
| `DB_PASSWORD` | Пароль БД |
| `DB_NAME` | Название базы данных |
| `JWT_ACCESS_SECRET` | Секрет для access token |
| `JWT_REFRESH_SECRET` | Секрет для refresh token |
| `JWT_ACCESS_EXPIRES_IN` | Время жизни access token (например `15m`) |
| `JWT_REFRESH_EXPIRES_IN` | Время жизни refresh token (например `7d`) |
| `PORT` | Порт NestJS сервера |
