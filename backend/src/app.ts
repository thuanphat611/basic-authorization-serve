import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';

import { envConfig, corsConfig } from '@config/index.js';
import { errorHandlerMiddleware, notFoundMiddleware } from '@middlewares/index.js';
import v1Router from '@routes/v1/index.js';

const app = express();

app.use(helmet());
app.use(cors(corsConfig));

if (envConfig.nodeEnv !== 'production') {
  app.use(morgan('dev'));
}

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/v1', v1Router);

app.use(notFoundMiddleware);
app.use(errorHandlerMiddleware);

export default app;
