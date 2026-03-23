import express from 'express';
import cors from 'cors';
import walletRoutes from './routes/wallet.js';
import bankRoutes from './routes/bankAccounts.js';
import transactionRoutes from './routes/transactions.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';
import { dbPath } from './db/database.js';
import { seedDemoData } from './db/demoData.js';

const app = express();
const PORT = process.env.PORT || 5000;
const DEFAULT_ORIGINS = ['http://localhost:5173', 'http://127.0.0.1:5173'];

function getAllowedOrigins() {
  const configured = process.env.ALLOWED_ORIGINS?.split(',')
    .map((value) => value.trim())
    .filter(Boolean);

  return configured?.length ? configured : DEFAULT_ORIGINS;
}

const allowedOrigins = getAllowedOrigins();

if (process.env.AUTO_SEED === 'true') {
  const inserted = seedDemoData();
  if (inserted) {
    process.stdout.write('Seeded demo data because the database was empty.\n');
  }
}

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
        return;
      }

      callback(new Error(`Origin ${origin} is not allowed by CORS`));
    },
    methods: ['GET', 'POST', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

app.use(express.json());

app.use('/api', walletRoutes);
app.use('/api', bankRoutes);
app.use('/api', transactionRoutes);

app.get('/api/health', (req, res) => {
  res.json({ ok: true });
});

app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {
  process.stdout.write(`WalletOS API listening on port ${PORT}\n`);
  process.stdout.write(`Allowed origins: ${allowedOrigins.join(', ')}\n`);
  process.stdout.write(`SQLite database: ${dbPath}\n`);
});
