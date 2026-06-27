import { Router } from 'express';

import healthRouter from './health.route.js';
import authRouter from './auth.route.js';
import productRouter from './product.route.js';
import { authMiddleware } from '@middlewares/index.js';

const v1Router = Router();

v1Router.use('/health', healthRouter);
v1Router.use('/auth', authRouter);

v1Router.use(authMiddleware);
v1Router.use('/products', productRouter);

export default v1Router;
