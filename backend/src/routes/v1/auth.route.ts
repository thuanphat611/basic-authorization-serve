import { Router } from 'express';

import { authController } from '@controllers/index.js';
import { validateRequestMiddleware } from '@middlewares/index.js';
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

export default router;
