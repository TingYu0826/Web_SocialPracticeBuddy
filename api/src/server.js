// src/server.js
import express from 'express';
import cors from 'cors';
import challenges from './routes/challenges.js';

const app = express();
app.use(cors({ origin: ['http://localhost:5173'], credentials: true }));
app.use(express.json());

app.use('/challenges', challenges);
app.get('/health', (_req, res) => res.send('ok'));

const PORT = Number(process.env.PORT || 4000);
app.listen(PORT, () => console.log(`API listening on http://localhost:${PORT}`));