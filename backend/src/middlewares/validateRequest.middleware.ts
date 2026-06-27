import type { NextFunction, Request, Response } from 'express';
import type { ObjectSchema } from 'joi';

import { HTTP_STATUS, createFailResponse } from '@utils/index.js';

const validateRequestMiddleware =
  (schema: ObjectSchema) =>
  (req: Request, res: Response, next: NextFunction): void => {
    const { error, value } = schema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
      convert: true,
    });

    if (error) {
      res.status(HTTP_STATUS.BAD_REQUEST).json(
        createFailResponse({
          code: HTTP_STATUS.BAD_REQUEST,
          message: 'Validation failed.',
          errors: error.details.map((detail) => ({
            field: detail.path.join('.'),
            message: detail.message,
          })),
        }).body,
      );

      return;
    }

    req.body = value;

    next();
  };

export default validateRequestMiddleware;
