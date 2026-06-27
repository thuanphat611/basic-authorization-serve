import type { NextFunction, Request, Response } from 'express';

import { authService } from '../services/index.js';

const register = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const response = await authService.register(req.body);

    res.status(response.code).json(response.body);
  } catch (error) {
    next(error);
  }
};

const authController = {
  register,
};

export default authController;
