import express from 'express';
import dotenv from 'dotenv';
import helmet from 'helmet';
import morgan from 'morgan';
import cors from 'cors';

dotenv.config();

const app = express();

const PORT = Number(process.env.PORT) || 3000;

app.use(helmet());
app.use(morgan('dev'));

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  }),
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Hello Express + TypeScript + pnpm',
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
