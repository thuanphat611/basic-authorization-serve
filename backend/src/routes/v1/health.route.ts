import { Router } from 'express';

import { createSuccessResponse } from '../../utils/index.js';

const healthRouter = Router();

healthRouter.get('/', (_req, res) => {
  const response = createSuccessResponse({
    message: 'Server is healthy.',
    payload: {
      status: 'OK',
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
    },
  });

  res.status(response.code).json(response.body);
});

export default healthRouter;
