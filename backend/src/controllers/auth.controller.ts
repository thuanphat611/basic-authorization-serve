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

const getMe = async (req: Request, res: Response) => {
  const response = await authService.getMe(req.user!.sub);

  res.status(response.code).json(response.body);
};

const forgotPassword = async (req: Request, res: Response) => {
  const response = await authService.forgotPassword(req.body.email);

  res.status(response.code).json(response.body);
};

const resetPassword = async (req: Request, res: Response) => {
  const response = await authService.resetPassword(req.body.token, req.body.password);

  res.status(response.code).json(response.body);
};

const logout = async (req: Request, res: Response) => {
  const response = await authService.logout(req.user!.id, req.body.refreshToken);

  res.status(response.code).json(response.body);
};

const authController = {
  register,
  login,
  refresh,
  getMe,
  forgotPassword,
  resetPassword,
  logout,
};

export default authController;
