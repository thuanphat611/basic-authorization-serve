import { Router } from 'express';

import { createSuccessResponse } from '@utils/index.js';

const productRouter = Router();

productRouter.get('/', (_req, res) => {
  const response = createSuccessResponse({
    message: 'Product endpoint is working.',
    payload: {
      status: 'OK',
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
    },
  });

  res.status(response.code).json(response.body);
});

export default productRouter;
