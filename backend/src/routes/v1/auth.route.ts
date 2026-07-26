import { Router } from 'express';

import { authController } from '@controllers/index.js';
import { authMiddleware, validateRequestMiddleware } from '@middlewares/index.js';
import { authValidator } from '@validators/index.js';

const router = Router();

router.post(
  '/register',
  validateRequestMiddleware(authValidator.registerSchema),
  authController.register,
);

router.post('/login', validateRequestMiddleware(authValidator.loginSchema), authController.login);

router.post(
  '/refresh',
  validateRequestMiddleware(authValidator.refreshSchema),
  authController.refresh,
);

router.get('/me', authMiddleware, authController.getMe);

router.post(
  '/forgot-password',
  validateRequestMiddleware(authValidator.forgotPasswordSchema),
  authController.forgotPassword,
);

router.post(
  '/reset-password',
  validateRequestMiddleware(authValidator.resetPasswordSchema),
  authController.resetPassword,
);

router.post(
  '/logout',
  authMiddleware,
  validateRequestMiddleware(authValidator.logoutSchema),
  authController.logout,
);

export default router;
