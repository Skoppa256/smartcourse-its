import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import router from './routes';

dotenv.config();

const app  = express();
const PORT = process.env.PORT ?? 5000;

app.use(cors({ origin: process.env.FRONTEND_URL ?? 'http://localhost:3000' }));
app.use(express.json());
app.use('/api', router);
app.get('/api/health', (_, res) => res.json({ status: 'ok', mode: 'in-memory', timestamp: new Date() }));
app.use((_req, res) => res.status(404).json({ success: false, error: 'Route not found' }));

app.listen(PORT, () => {
  console.log(`🚀 SmartCourse API  →  http://localhost:${PORT}`);
  console.log(`   Mode: in-memory (no database required)`);
  console.log(`   Health: http://localhost:${PORT}/api/health`);
});

export { app };
