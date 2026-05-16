import express from 'express';
import Redis from 'ioredis';

const app = express();
const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');
app.use(express.json());

const QUEUE_KEY = 'queue:emails';

app.post('/email', async (req, res) => {
    const job = {
        to: req.body.to,
        subject: req.body.subject,
        body: req.body.body,
        createdAt: new Date().toISOString()
    }
    await redis.lpush(QUEUE_KEY, JSON.stringify(job));
    res.status(201).send({ message: 'Email added to queue' });
});

app.get('/email/process-one', async (req, res) => {
    const rawJob = await redis.rpop(QUEUE_KEY);
    if (!rawJob) {
        return res.status(404).send({ message: 'No email to process' });
    }
    const job = JSON.parse(rawJob);
    res.json({ message: 'Email processed', job });
});

app.listen(3000, () => {
    console.log('Email queue service running on port http://localhost:3000');
});