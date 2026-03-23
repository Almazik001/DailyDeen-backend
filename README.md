# DailyDeen Backend

Backend API for DailyDeen authentication, tasks, and lookup data.

## Stack

- Express
- TypeScript
- Prisma
- PostgreSQL

## Quick start

1. Copy `.env.example` to `.env`
2. Install dependencies with `npm install`
3. Initialize the local PostgreSQL cluster with `npm run db:init`
4. Start the local PostgreSQL server with `npm run db:start`
5. Run `npm run prisma:generate`
6. Run `npm run prisma:migrate -- --name init`
7. Run `npm run db:seed`
8. Start the server with `npm run dev`

Example local connection string:

```env
DATABASE_URL="postgresql://dailydeen:dailydeen@localhost:5440/dailydeen?schema=public"
```

The local database files are stored in `.pgdata`.

## Architecture

```txt
src/
  app/
  config/
  modules/
    auth/
    users/
    tasks/
    categories/
    statuses/
    priorities/
  middlewares/
  shared/
  utils/
```

## Endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `PATCH /api/users/me`
- `GET /api/notifications`
- `PATCH /api/notifications/:id/read`
- `PATCH /api/notifications/read-all`
- `GET /api/tasks`
- `GET /api/tasks/:id`
- `POST /api/tasks`
- `PATCH /api/tasks/:id/complete`
- `PATCH /api/tasks/:id`
- `DELETE /api/tasks/:id`
- `GET /api/categories`
- `POST /api/categories`
- `PATCH /api/categories/:id`
- `DELETE /api/categories/:id`
- `GET /api/statuses`
- `POST /api/statuses`
- `PATCH /api/statuses/:id`
- `DELETE /api/statuses/:id`
- `GET /api/priorities`
- `POST /api/priorities`
- `PATCH /api/priorities/:id`
- `DELETE /api/priorities/:id`

## Birthday Notifications

- Set `birthDate` on the user profile in `YYYY-MM-DD` format.
- The API generates in-app birthday notifications for the current user on login/profile access.
- A same-day birthday notification is returned with `type: "birthday-today"`, `showAsModal: true`, and a `quote`.
- To show the birthday modal only once per day in the frontend, display it only for unread `birthday-today` notifications and call `PATCH /api/notifications/:id/read` when the user closes it.
- You can also process birthday notifications for all users with `npm run notifications:birthday`.
