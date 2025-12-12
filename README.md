# Octofit Tracker

A fitness tracking app with user authentication, activity logging, team management, leaderboards, and personalized workout suggestions.

## Local Setup

1. **Install dependencies**: Run `npm run bootstrap` to install all dependencies across the monorepo.

2. **Initialize the database**:

   - Navigate to the backend package: `cd packages/backend`
   - Generate Prisma client: `npm run prisma:generate`
   - Push the schema to the database: `npm run prisma:migrate`
   - Seed the database with initial data: `npm run prisma:seed`

3. **Environment setup**:

   - Copy `.env.example` to `.env` in the root for backend configuration.
   - Copy `packages/backend/.env.local.example` to `packages/backend/.env.local` if needed.
   - Copy `packages/frontend/.env.local.example` to `packages/frontend/.env.local` if needed.

4. **Start development servers**: Run `npm run dev` to start both backend and frontend concurrently.

## Development Commands

- **Combined dev**: `npm run dev` (starts backend on port 8003 and frontend on port 3000)
- **Backend only**: `npm run dev --workspace=packages/backend`
- **Frontend only**: `npm run dev --workspace=packages/frontend`
- **Production**: `npm start` (starts both in production mode)

## Testing

- **Run all tests**: `npm test`
- **Run backend tests only**: `npm run test --workspace=packages/backend`
- **Run frontend tests only**: `npm run test --workspace=packages/frontend`

## Seeding Data

To populate the database with sample data, run `npm run prisma:seed` in the backend package directory.

## Services

- Frontend: http://localhost:3000 (Vite dev server with API proxy)
- Backend: http://localhost:8003 (Express API server)

## API Communication

The frontend uses a Vite proxy to forward `/api` requests to the backend, enabling seamless development without CORS issues.

## API Endpoints

### Authentication

- `POST /api/auth/login` - Login with username and password
  - Body: `{ "username": "string", "password": "string" }`
  - Response: `{ "token": "jwt_token" }`

### Workouts

- `GET /api/workouts` - Get all workouts
- `GET /api/workouts/:id` - Get a specific workout
- `POST /api/workouts` - Create a new workout (requires authentication)
  - Body: `{ "title": "string", "description": "string", "date": "ISO_date", "durationMinutes": number, "studentId": "string" }`
- `PUT /api/workouts/:id` - Update a workout (requires authentication)
- `DELETE /api/workouts/:id` - Delete a workout (requires authentication)

### Students

- `GET /api/students` - Get all students
- `GET /api/students/:id` - Get a specific student
- `POST /api/students` - Create a new student (requires authentication)
- `PUT /api/students/:id` - Update a student (requires authentication)
- `DELETE /api/students/:id` - Delete a student (requires authentication)

### Example cURL Commands

**Login**:

```bash
curl -X POST http://localhost:8003/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username": "admin", "password": "password"}'
```

**Create a Workout** (replace `YOUR_JWT_TOKEN` with actual token):

```bash
curl -X POST http://localhost:8003/api/workouts \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "title": "Morning Run",
    "description": "5km run in the park",
    "date": "2023-10-01T08:00:00Z",
    "durationMinutes": 30,
    "studentId": "student_id_here"
  }'
```

## Troubleshooting

### Devcontainer Issues

- **Port conflicts**: If ports 3000 or 8003 are in use, stop other services or change ports in the respective config files.
- **Binding to localhost**: Ensure servers bind to `0.0.0.0` instead of `localhost` for devcontainer access.

### Prisma Issues

- **Prisma client not found**: Run `npm run prisma:generate` in the backend directory after installing dependencies.
- **Database connection errors**: Ensure the `DATABASE_URL` in `.env` points to the correct SQLite file path.
- **Migration failures**: If schema changes, run `npm run prisma:migrate` to apply changes.
- **Seeding errors**: Make sure the database is initialized before seeding; run `npm run prisma:migrate` first.

### General

- **Tests failing**: Ensure all dependencies are installed and the database is seeded for integration tests.
- **CORS errors**: The frontend proxy should handle this; if issues persist, check Vite config.

## Code Structure

- Backend code: `packages/backend`
- Frontend code: `packages/frontend`
- Database schema: `packages/backend/prisma/schema.prisma`
