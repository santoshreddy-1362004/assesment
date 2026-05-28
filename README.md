# VedaAI Assessment Creator

VedaAI is an AI-assisted assessment creation platform for teachers. It helps generate structured question papers from teacher instructions, pasted source text, or uploaded files, then presents the result in a clean dashboard with real-time status updates.

The application is organized as a monorepo with a Next.js frontend, an Express/MongoDB backend, and a BullMQ worker for asynchronous question-paper generation.

## Highlights

- Create assessments with a title, subject, due date, instructions, and question breakdown.
- Upload a text file or paste source material for generation.
- Queue generation jobs with BullMQ and Redis.
- Generate structured output through a configurable LLM provider or the built-in mock generator.
- Track assignment status in real time through WebSocket updates.
- View generated papers in a section-by-section layout.
- Render multiple-choice options when available.
- Download the final paper as a printable PDF.
- Search, filter, and remove assignments from the dashboard.

## Architecture

- Frontend: Next.js app router UI in `frontend/`
- Backend API: Express server in `backend/`
- Worker: BullMQ job processor in `backend/src/worker.ts`
- Database: MongoDB for assignments and generated results
- Queue: Redis for job processing and pub/sub events
- Real-time updates: WebSocket endpoint at `/ws`

The backend stores assignments, pushes generation jobs to the queue, and publishes status events. The worker consumes jobs, builds the assessment prompt, calls the configured generator, validates the response, and saves the final result.

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Express
- MongoDB and Mongoose
- Redis and BullMQ
- WebSocket
- Zod
- Tailwind CSS 4

## Repository Structure

```text
.
├── backend/              # Express API, worker, models, queue, and services
├── frontend/             # Next.js app and UI components
├── docker-compose.yml    # Local development stack
└── README.md
```

## Features

### Frontend

- Dashboard with assignment cards, search, and status filters
- Create-assignment flow with question-type breakdown
- Output page with paper metadata, section grouping, and print/download support
- Responsive shell with sidebar and mobile navigation
- Assignment removal from the dashboard

### Backend

- Assignment creation, listing, retrieval, regeneration, and deletion
- File upload support for plain text source files
- Job queue integration via BullMQ
- WebSocket broadcasting for live assignment status
- MongoDB persistence for assignments and generated outputs

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm
- Docker and Docker Compose for local MongoDB and Redis

### Local Development with Docker

From the repository root:

```bash
docker compose up -d
```

This starts:

- MongoDB on port `27017`
- Redis on port `6379`
- Backend API on port `4000`
- Worker process
- Frontend on port `3000`

### Manual Development

If you prefer to run each app manually, start the data services first:

```bash
docker compose up -d mongo redis
```

Then run the backend and worker:

```bash
cd backend
npm install
cp .env.sample .env
npm run dev
npm run dev:worker
```

In another terminal, run the frontend:

```bash
cd frontend
npm install
cp .env.local.example .env.local
npm run dev
```

Open the frontend at `http://localhost:3000`.

## Environment Variables

### Backend

Use `backend/.env.sample` as the starting point.

| Variable | Description |
| --- | --- |
| `PORT` | API port, defaults to `4000` |
| `MONGODB_URI` | MongoDB connection string |
| `REDIS_URL` | Redis connection string |
| `UPLOADS_DIR` | Folder used to store uploaded files |
| `LLM_PROVIDER` | `mock`, `groq`, `openai`, or `ollama` |
| `LLM_API_KEY` | API key for the selected provider |
| `LLM_MODEL` | Model name used by the provider |
| `LLM_ENDPOINT` | Provider endpoint URL |
| `LLM_TIMEOUT_MS` | Request timeout in milliseconds |
| `LLM_STRICT` | Fail generation if the output cannot be parsed |

### Frontend

Use `frontend/.env.local.example` as the starting point.

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_API_URL` | Public backend API URL |
| `NEXT_PUBLIC_WS_URL` | Public WebSocket URL, usually `wss://<backend>/ws` |

## Scripts

### Backend

From `backend/`:

```bash
npm run dev
npm run dev:worker
npm run build
npm run start
npm run start:worker
npm run lint
```

### Frontend

From `frontend/`:

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## API Endpoints

### Health

- `GET /api/health`

### Assignments

- `POST /api/assignments` - create and queue a new assignment
- `GET /api/assignments` - list assignments
- `GET /api/assignments/:id` - fetch a single assignment and its result
- `POST /api/assignments/:id/regenerate` - re-queue an assignment
- `DELETE /api/assignments/:id` - remove an assignment and its result

## WebSocket Events

Connect to the backend at:

```text
ws://localhost:4000/ws?assignmentId=<id>
```

In production, use `wss://` instead of `ws://`.

The server publishes assignment lifecycle events such as:

- `assignment.queued`
- `assignment.processing`
- `assignment.completed`
- `assignment.failed`

Each event includes the assignment ID, status, and optional progress or error details.

## LLM Providers

The backend supports the following generation modes:

- `mock` for local testing without external API calls
- `groq` for Groq’s OpenAI-compatible API
- `openai` for OpenAI-compatible endpoints
- `ollama` for local models

If the configured provider fails or returns invalid output, the worker can fall back to the mock generator depending on `LLM_STRICT`.

## Deployment

### Render

Recommended setup:

- Frontend: Render Web Service from `frontend/`
- Backend API: Render Web Service from `backend/`
- Worker: Render Background Worker from `backend/`

For the backend and worker, use:

```bash
npm install && npm run build
```

For the backend API start command:

```bash
npm run start
```

For the worker start command:

```bash
npm run start:worker
```

Set the frontend environment variables to point to the deployed backend:

```dotenv
NEXT_PUBLIC_API_URL=https://your-backend.onrender.com
NEXT_PUBLIC_WS_URL=wss://your-backend.onrender.com/ws
```

### Managed Services

- Use MongoDB Atlas or another managed MongoDB service.
- Use Render Redis, Upstash, or another managed Redis provider.

### Production Notes

- Ensure `MONGODB_URI` starts with `mongodb://` or `mongodb+srv://`.
- Ensure `REDIS_URL` points to a real Redis host, not a placeholder.
- If your deployment plan does not include a separate worker service, the API and worker can be started together in one service.

## Troubleshooting

- If assignments never leave the queued state, confirm the worker is running and connected to Redis.
- If the backend crashes on startup, verify `MONGODB_URI` and `REDIS_URL`.
- If the output page never updates in real time, confirm `NEXT_PUBLIC_WS_URL` is correct and uses `wss://` in production.
- If uploaded files disappear on restart, configure persistent storage for the backend upload directory.

## License

No license has been specified for this repository.