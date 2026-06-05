# Redis Sample Apps

This workspace contains multiple small Redis-based Node.js sample applications demonstrating common Redis patterns:

- `Email-queue` - simple email job queue using Redis lists
- `LoginOTPwithTTL` - OTP generation and verification with Redis key expiration
- `SiteBanner` - store a site banner message in Redis
- `UserProfileOnCache-Json-VS-Hash` - compare storing user profiles as JSON vs Redis hashes
- `setup-local-redis` - local Redis/Mongo connectivity check service

---

## Prerequisites

- Node.js 18+ installed
- npm installed
- Docker and Docker Compose installed (optional but recommended for Redis/Mongo)

---

## Start Redis and Mongo

From the repository root:

```bash
docker compose up -d
```

This brings up:

- `redis` on port `6379`
- `mongoDB` on port `27017`

If you prefer local services, set `REDIS_URL` and `MONGO_URL` before running the apps.

---

## Run a sample app

Each sample has its own folder. For example:

```bash
cd Email-queue
npm install
npm run dev
```

Repeat for the other folders:

- `LoginOTPwithTTL`
- `SiteBanner`
- `UserProfileOnCache-Json-VS-Hash`
- `setup-local-redis`

> Note: these samples all listen on port `3000`, so start only one service at a time or update the port in `src/index.js`.

---

## App summaries

### Email-queue

A simple Redis-backed queue using a list key:

- `POST /email` - add an email job to the queue
- `GET /email/process-one` - process one email job using `RPOP`

Redis key used: `queue:emails`

### LoginOTPwithTTL

Generates an OTP for a phone number and stores it with expiration:

- `POST /otp` - generate OTP and store it with `EX 30`
- `POST /otp/verify` - verify OTP and delete it after success
- `GET /otp/:phone/ttl` - check remaining TTL for the OTP key

Key format: `otp:<phone>`

### SiteBanner

Stores a single banner message in Redis:

- `POST /banner` - set banner text
- `GET /banner` - get banner text
- `DELETE /banner` - remove banner
- `GET /banner/exists` - check if banner exists

Redis key used: `app:banner`

### UserProfileOnCache-Json-VS-Hash

Demonstrates two Redis storage patterns for user profiles:

- `POST /user/:id/json` - save full profile as JSON string
- `GET /user/:id/json` - retrieve JSON profile
- `POST /user/:id/hash` - save profile as Redis hash
- `GET /user/:id/hash` - retrieve profile from Redis hash

Key formats:

- `user:<id>:json`
- `user:<id>:hash`

### setup-local-redis

A connectivity check service for Redis and Mongo:

- `GET /redis` - ping Redis
- `GET /mongo` - connect to MongoDB and report database name

Environment variables:

- `REDIS_URL` (default `redis://localhost:6379`)
- `MONGO_URL` (default `mongodb://localhost:27017/redis`)

---

## Example curl commands

```bash
curl -X POST http://localhost:3000/email -H "Content-Type: application/json" -d '{"to":"user@example.com","subject":"Hello","body":"Test"}'

curl http://localhost:3000/email/process-one

curl -X POST http://localhost:3000/otp -H "Content-Type: application/json" -d '{"phone":"1234567890"}'

curl -X POST http://localhost:3000/otp/verify -H "Content-Type: application/json" -d '{"phone":"1234567890","otp":"123456"}'

curl -X POST http://localhost:3000/banner -H "Content-Type: application/json" -d '{"message":"Welcome!"}'

curl -X POST http://localhost:3000/user/1/json -H "Content-Type: application/json" -d '{"name":"Alice","email":"alice@example.com"}'

curl http://localhost:3000/redis
```

---

## Notes

- All sample apps use `express` and `ioredis`.
- If Redis or Mongo is not available, set correct connection URLs via environment variables.
- Use `docker compose logs -f` to inspect service logs.

---

## For Learners

This repository is designed as a hands-on learning playground for common Redis patterns used with Node.js. If you're new to Redis or these examples, follow the quick steps below and then open `LEARNERS.md` for exercises and deeper explanations.

- **Try one app at a time:** Each sample listens on port `3000` by default. Start only one service or change `PORT` in `src/index.js`.
- **Use Docker for services:** Run `docker compose up -d` to start Redis and Mongo locally.
- **Run a sample:**

```bash
cd Email-queue
npm install
npm run dev
```

- **Inspect keys:** Use `redis-cli` or a GUI (RedisInsight) to inspect keys created by the samples.
- **Explore `LEARNERS.md`:** contains guided exercises, learning objectives, and suggestions for modifications you can try.
