import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';

import v1Router from './routes/v1/index.js';

const app = express();

app.use(helmet());

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  }),
);

if (process.env.NODE_ENV !== 'production') {
  app.use(morgan('dev'));
}

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Hello Express + TypeScript + pnpm',
  });
});

app.use('/api/v1', v1Router);

export default app;
