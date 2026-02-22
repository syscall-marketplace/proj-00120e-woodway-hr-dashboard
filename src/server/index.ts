// Entry point — imports and mounts all route modules
import express from 'express';
import cors from 'cors';
import { authRouter } from './routes/auth.js';
import { dataRouter } from './routes/data.js';

const app = express();
const PORT = process.env.PORT ?? 3200;

app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json());

app.use('/api/auth', authRouter);
app.use('/api', dataRouter);

app.listen(PORT, () => {
  console.log(`[server] listening on http://localhost:${PORT}`);
});
