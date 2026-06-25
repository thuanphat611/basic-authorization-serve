import express from 'express';
import dotenv from 'dotenv';

dotenv.config();

const app = express();

const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Hello Express + TypeScript + pnpm',
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
