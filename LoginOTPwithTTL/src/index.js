import express from 'express';
import Redis from 'ioredis';

const app = express();
const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');

app.use(express.json());

function otpKey(phone) {
    return `otp:${phone}`;
}

app.post('/otp', async (req, res) => {
    const { phone } = req.body;
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    await redis.set(otpKey(phone), otp, 'EX', 30);
    res.json({ message: 'OTP sent', otp });
});
app.post('/otp/verify', async (req, res) => {
    const { phone, otp } = req.body;
    const storedOtp = await redis.get(otpKey(phone));
    if (!storedOtp) {
        return res.status(400).json({ success: false, message: 'OTP expired or not found' });
    }
    if (storedOtp !== otp) {
        return res.status(400).json({ success: false, message: 'Invalid OTP' });
    }
    await redis.del(otpKey(phone));
    res.json({ success: true, message: 'OTP verified' });
});

app.get('/otp/:phone/ttl', async (req, res) => {
    const ttl = await redis.ttl(otpKey(req.params.phone));
    res.json({ ttl });
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});