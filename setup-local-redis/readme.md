# setup-local-redis

This small helper app checks connectivity to local Redis and MongoDB services. It's useful when you're learning the samples and want a quick health check.

## Environment

- `REDIS_URL` (default: `redis://localhost:6379`)
- `MONGO_URL` (default: `mongodb://localhost:27017/redis`)

## Quick Start

1. Ensure Redis and Mongo are running (use `docker compose up -d` at repo root or start local services).
2. Run the service:

```bash
cd setup-local-redis
npm install
npm run dev
```

3. Open the endpoints:

- `GET /redis` — pings Redis and returns pong status
- `GET /mongo` — connects to MongoDB and returns the database name

Use these endpoints to verify your environment before running other samples.
