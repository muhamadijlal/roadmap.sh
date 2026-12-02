# todo.list.api

A RESTful API for a personal to-do list, built with Node.js, Express, Knex and MySQL. Users can register and log in (JWT), then create, read, update and delete their own todos. Each user can only access their own data.

Project URL: https://roadmap.sh/projects/todo-list-api

Repository: https://github.com/muhamadijlal/roadmap.sh

## Requirements

- Node.js 20.12 or newer (uses `process.loadEnvFile` and `import.meta.dirname`)
- A running MySQL (or MariaDB) server with an empty database already created

## Installation

```bash
git clone https://github.com/muhamadijlal/roadmap.sh.git
cd roadmap.sh/todo.list.api
npm install
```

Create a `.env` file from the example, then generate a `JWT_SECRET`.

```bash
cp .env.example .env
npm run generate:secret
```

```env
PORT=3000
NODE_ENV="development"
JWT_SECRET=

DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER="root"
DB_PASSWORD=
DB_NAME="todo"
```

| Variable | Description |
| --- | --- |
| `PORT` | Port the server listens on (default `3000`) |
| `NODE_ENV` | Environment name (default `development`) |
| `JWT_SECRET` | Secret used to sign tokens. Required. Create it with `npm run generate:secret` |
| `JWT_EXPIRES_IN` | Token lifetime (default `1h`). Optional |
| `DB_HOST` | MySQL host (default `127.0.0.1`) |
| `DB_PORT` | MySQL port (default `3306`) |
| `DB_USER` | Database user. Required |
| `DB_PASSWORD` | Database password (default empty) |
| `DB_NAME` | Database name. Required. The database must already exist |

The app refuses to start if `DB_USER`, `DB_NAME` or `JWT_SECRET` is missing. All environment variables are read in one place, `src/config/env.js`.

## Database migration

Create the database first (migrations do not create it):

```sql
CREATE DATABASE todo;
```

Then run the migrations:

```bash
npm run migrate            # apply all pending migrations
npm run migrate:rollback   # undo the last batch
npm run migrate:make name  # create a new migration file
```

The `users` table:

| Column | Type | Notes |
| --- | --- | --- |
| `id` | `INT UNSIGNED` | Primary key, auto increment |
| `name` | `VARCHAR(100)` | Required |
| `email` | `VARCHAR(150)` | Required, `UNIQUE` |
| `password` | `VARCHAR(255)` | Required, bcrypt hash |
| `created_at` | `TIMESTAMP` | Set on insert |
| `updated_at` | `TIMESTAMP` | Updated automatically on every change |

The `todos` table:

| Column | Type | Notes |
| --- | --- | --- |
| `id` | `INT UNSIGNED` | Primary key, auto increment |
| `user_id` | `INT UNSIGNED` | Foreign key to `users.id`, `ON DELETE CASCADE` |
| `title` | `VARCHAR(255)` | Required |
| `description` | `TEXT` | Optional |
| `is_completed` | `TINYINT(1)` | Default `0` |
| `created_at` | `TIMESTAMP` | Set on insert |
| `updated_at` | `TIMESTAMP` | Updated automatically on every change |

There is a composite index on `todos (user_id, is_completed)`. Deleting a user also deletes all of their todos.

## Running

```bash
npm run dev     # with --watch, restarts on file changes
npm start       # without watch
```

The server starts at `http://localhost:3000` (or your `PORT`).

## API

Responses use a single format:

```json
{ "data": { } }
```

```json
{ "error": { "code": "VALIDATION_ERROR", "message": "...", "details": [] } }
```

### Health

| Method | Path | Description | Success |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Checks the database with `SELECT 1` | `200`, or `503` if the database is unreachable |

### Auth

Base path: `/api/v1/auth`

| Method | Path | Description | Success |
| --- | --- | --- | --- |
| `POST` | `/register` | Create an account | `201` |
| `POST` | `/login` | Log in and receive a token | `200` |
| `GET` | `/me` | Current user (needs token) | `200` |

Register body: `name` (1-100 characters), `email`, `password` (8-72 characters). Login body: `email`, `password`. Emails are trimmed and lowercased. Login returns `{ "data": { "token": "...", "user": { } } }`.

Send the token on every protected request:

```
Authorization: Bearer <token>
```

### Todos

Base path: `/api/v1/todos`. Every route needs a token.

| Method | Path | Description | Success |
| --- | --- | --- | --- |
| `POST` | `/` | Create a todo | `201` |
| `GET` | `/` | List your todos | `200` |
| `GET` | `/:id` | Get one todo | `200` |
| `PATCH` | `/:id` | Update `title`, `description` and/or `is_completed` | `200` |
| `DELETE` | `/:id` | Delete a todo | `204` |

- Create body: `title` (required, up to 255 characters), `description` (optional).
- Update body: any of `title`, `description` (can be `null`), `is_completed` (boolean). At least one field is required.
- List query: `page` (default `1`), `limit` (default `10`, max `100`), `is_completed` (`true` or `false`). Newest first. The response includes `meta: { page, limit, total }`.
- A todo that belongs to another user is treated as not found (`404`).

### Error codes

| Status | Code | When |
| --- | --- | --- |
| `400` | `VALIDATION_ERROR` | Invalid body, params or query. `details` lists each field |
| `400` | `INVALID_JSON` | The request body is not valid JSON |
| `401` | `UNAUTHORIZED` | Missing, invalid or expired token |
| `401` | `INVALID_CREDENTIALS` | Wrong email or password |
| `404` | `TODO_NOT_FOUND` | The todo does not exist or is not yours |
| `404` | `NOT_FOUND` | The route does not exist |
| `409` | `EMAIL_TAKEN` | The email is already registered |
| `500` | `INTERNAL_ERROR` | Unexpected error. Details are only written to the server log |
| `503` | `SERVICE_UNAVAILABLE` | The database is unreachable (health check) |

## Example

```bash
# register and log in
curl -X POST http://localhost:3000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Budi","email":"budi@example.com","password":"rahasia123"}'

curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"budi@example.com","password":"rahasia123"}'

# create a todo
curl -X POST http://localhost:3000/api/v1/todos \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"title":"Buy milk","description":"2 liters"}'

# list completed todos
curl "http://localhost:3000/api/v1/todos?is_completed=true" \
  -H "Authorization: Bearer <token>"
```

## Project structure

```
app.js                       Express app, routes and error handlers
server.js                    Entry point
scripts/generate-secret.js   Writes a random JWT_SECRET into .env
src/
  config/                    env.js, db.js (shared Knex instance), knexfile.js
  controllers/               Read the request, call a service, send the response
  services/                  Business logic and database queries
  routes/                    Route definitions
  validators/                zod schemas
  middlewares/               authenticate, validate, notFound, errorHandler
  utils/AppError.js          Error with status code and error code
  database/                  migrations/, migration.stub, timestamps helper
```

Request flow: route, then controller, then service, then database.

## Tech stack

- Node.js, Express 5
- Knex with MySQL (`mysql2`)
- `bcrypt` and `jsonwebtoken` for authentication
- `zod` for request validation
