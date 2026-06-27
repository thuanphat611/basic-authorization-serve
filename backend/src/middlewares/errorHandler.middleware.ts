import type { ErrorRequestHandler } from 'express';

import { envConfig } from '@config/index.js';
import { createFailResponse, HTTP_STATUS } from '@utils/index.js';

const errorHandlerMiddleware: ErrorRequestHandler = (error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  console.error(error);

  const response = createFailResponse({
    code: HTTP_STATUS.INTERNAL_SERVER_ERROR,
    message:
      envConfig.nodeEnv === 'production'
        ? 'Internal server error.'
        : error instanceof Error
          ? error.message
          : 'Unknown error.',
  });

  res.status(response.code).json(response.body);
};

export default errorHandlerMiddleware;
