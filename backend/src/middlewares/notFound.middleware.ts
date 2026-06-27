import type { Request, Response } from 'express';

import { createFailResponse, HTTP_STATUS } from '@utils/index.js';

const notFoundMiddleware = (req: Request, res: Response): void => {
  const response = createFailResponse({
    code: HTTP_STATUS.NOT_FOUND,
    message: 'The requested endpoint was not found.',
    errors: [
      {
        field: 'route',
        message: `${req.method} ${req.originalUrl}`,
      },
    ],
  });

  res.status(response.code).json(response.body);
};

export default notFoundMiddleware;
