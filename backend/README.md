# VedaAI Backend

## Quick Start

```bash
cd backend
npm install
cp .env.sample .env
npm run dev
npm run dev:worker
```

## Required Services

- MongoDB
- Redis

If you want a quick local setup, run from repo root:

```bash
docker compose up -d
```

Then start the API and worker:

```bash
cd backend
npm run dev
npm run dev:worker
```

## API

- `POST /api/assignments`
- `GET /api/assignments`
- `GET /api/assignments/:id`
- `POST /api/assignments/:id/regenerate`
- `GET /api/health`

## WebSocket

- Connect to `ws://localhost:4000/ws?assignmentId=<id>`
- Or send `{ "type": "subscribe", "assignmentId": "<id>" }`

Events are published as JSON with `type`, `assignmentId`, and `status`.

## Render Deployment Notes

Create two services on Render:

- Web service: `npm install && npm run build` then `npm run start`
- Worker service: `npm install && npm run build` then `npm run start:worker`

Set environment variables in both:

- `PORT` (Render sets this automatically for web)
- `MONGODB_URI`
- `REDIS_URL`
- `LLM_PROVIDER` (set to `openai`, `groq`, `ollama`, or `mock`)
- `LLM_API_KEY`
- `LLM_MODEL`
- `LLM_ENDPOINT`

## Ollama (Free Local LLM)

1) Start Ollama with Docker:

```bash
cd ..
docker compose --profile ollama up -d
```

2) Pull a model:

```bash
docker exec -it vedaai-ollama ollama pull llama3.1:8b
```

3) Set env vars (root .env):

```
LLM_PROVIDER=ollama
LLM_API_KEY=
LLM_MODEL=llama3.1:8b
LLM_ENDPOINT=http://ollama:11434/api/chat
LLM_STRICT=true
```

4) Rebuild and restart:

```bash
docker compose down
docker compose up -d --build
```
