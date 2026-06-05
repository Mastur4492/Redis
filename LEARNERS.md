# Learner Guide

Welcome! This guide helps you explore the sample Redis apps in this repository.

## Goals

- Understand basic Redis data types used in the samples: lists, strings, hashes, and key TTLs.
- Learn to integrate Redis with Node.js using `ioredis`.
- Compare storing JSON blobs vs Redis hashes for user profiles.
- Practice simple queueing and OTP patterns.

## Quick Start

1. Start Redis and Mongo (optional) with Docker:

```bash
docker compose up -d
```

2. Pick a sample folder (e.g., `Email-queue`), then:

```bash
cd Email-queue
npm install
npm run dev
```

3. Use `curl` or Postman to exercise endpoints. See `README.md` example curl commands.

## Suggested Exercises

- Email-queue: change the queue key prefix, implement a worker that processes jobs continuously, and add retries.
- LoginOTPwithTTL: change OTP TTL and add rate limiting per phone number before generating OTP.
- SiteBanner: add a `GET /banner/html` endpoint that returns a minimal HTML page showing the banner.
- UserProfileOnCache-Json-VS-Hash: implement a script that migrates a JSON profile into a hash and compare memory usage.

## What to Explore

- Connect a Redis GUI (RedisInsight) to `redis://localhost:6379` and watch keys change when you call endpoints.
- Inspect TTLs with `TTL` command and observe automatic expiry behavior.
- Use `MONITOR` (careful on production) to see commands the apps send to Redis.

## Next Steps

- Modify a sample, push to your fork, and create a small README in the sample folder describing your change.
- Try deploying one sample to a cloud instance and connect it to a managed Redis to see production differences.

Happy learning!
