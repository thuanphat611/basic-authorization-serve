import type { NextFunction, Request, Response } from 'express';

import { authService } from '@services/index.js';
import { getDeviceInfo } from '@utils/index.js';

const register = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const response = await authService.register(req.body);

    res.status(response.code).json(response.body);
  } catch (error) {
    next(error);
  }
};

const login = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { email, password } = req.body;
    const userAgent = getDeviceInfo(req.headers['user-agent']);
    const response = await authService.login(email, password, userAgent);

    res.status(response.code).json(response.body);
  } catch (error) {
    next(error);
  }
};

const refresh = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userAgent = getDeviceInfo(req.headers['user-agent']);
    const response = await authService.refresh(req.body.refreshToken, userAgent);

    res.status(response.code).json(response.body);
  } catch (error) {
    next(error);
  }
};

const authController = {
  register,
  login,
  refresh,
};

export default authController;
