import type { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';

import { HTTP_STATUS, createFailResponse, verifyAccessToken } from '@utils/index.js';

const authMiddleware = (req: Request, res: Response, next: NextFunction): void => {
  const authorization = req.headers.authorization;

  if (!authorization?.startsWith('Bearer ')) {
    const response = createFailResponse({
      code: HTTP_STATUS.UNAUTHORIZED,
      message: 'You are not authorized to access this resource.',
    });

    res.status(response.code).json(response.body);
    return;
  }

  const token = authorization.slice(7);

  try {
    const payload = verifyAccessToken(token);

    req.user = payload;

    next();
  } catch (error) {
    let message = 'Invalid access token.';

    if (error instanceof jwt.TokenExpiredError) {
      message = 'Access token has expired.';
    }

    const response = createFailResponse({
      code: HTTP_STATUS.UNAUTHORIZED,
      message,
    });

    res.status(response.code).json(response.body);
  }
};

export default authMiddleware;
