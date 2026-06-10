# TaskTrek Backend

A simple Express + MongoDB backend for managing todos.

## Features
- CRUD endpoints for todos
- Health check endpoint
- Environment-based MongoDB configuration
- Test coverage for core routes

## Getting Started

1. Install dependencies:
   npm install
2. Copy the example environment file and update values if needed:
   cp .env.example .env
3. Start MongoDB locally on `mongodb://127.0.0.1:27017/tasktrek`
4. Run the server:
   npm start

For development with auto-reload:
   npm run dev

## API Routes
- GET /health
- GET /api/todos
- GET /api/todos/:id
- POST /api/todos
- PUT /api/todos/:id
- DELETE /api/todos/:id
- GET /api/todos/dashboard

## Testing

Run the test suite:
   npm test
