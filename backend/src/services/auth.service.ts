import { envConfig } from '@config/index.js';
import { authRepository } from '@repositories/index.js';
import {
  HTTP_STATUS,
  USER_STATUS,
  createFailResponse,
  createSuccessResponse,
  generateAccessToken,
  generateRandomToken,
  generateRefreshToken,
  hashPassword,
  hashToken,
  verifyPassword,
  verifyRefreshToken,
} from '@utils/index.js';

import { emailService } from './index.js';

interface RegisterParams {
  email: string;
  username: string;
  password: string;
}

interface userAgentInfo {
  deviceName?: string;
  deviceOs?: string;
  browser?: string;
}

const register = async ({ email, username, password }: RegisterParams) => {
  const emailExists = await authRepository.findUserByEmail(email);

  if (emailExists) {
    return createFailResponse({
      code: HTTP_STATUS.CONFLICT,
      message: 'Email is already registered.',
    });
  }

  const usernameExists = await authRepository.findUserByUsername(username);

  if (usernameExists) {
    return createFailResponse({
      code: HTTP_STATUS.CONFLICT,
      message: 'Username is already taken.',
    });
  }

  const passwordHash = await hashPassword(password);

  const user = await authRepository.createUser({
    email,
    username,
    passwordHash,
  });

  return createSuccessResponse({
    code: HTTP_STATUS.CREATED,
    message: 'User registered successfully.',
    payload: {
      id: user.id,
      email: user.email,
      username: user.username,
    },
  });
};

const login = async (email: string, password: string, userAgent?: userAgentInfo) => {
  const user = await authRepository.findUserByEmail(email);

  if (!user) {
    return createFailResponse({
      code: HTTP_STATUS.UNAUTHORIZED,
      message: 'Invalid email or password.',
    });
  }

  if (user.status !== USER_STATUS.ACTIVE) {
    return createFailResponse({
      code: HTTP_STATUS.FORBIDDEN,
      message: 'Your account is unavailable.',
    });
  }

  const passwordCorrect = await verifyPassword(password, user.passwordHash);

  if (!passwordCorrect) {
    return createFailResponse({
      code: HTTP_STATUS.UNAUTHORIZED,
      message: 'Invalid email or password.',
    });
  }

  const accessToken = generateAccessToken(user.id, user.email);
  const refreshToken = generateRefreshToken(user.id, user.email);

  await authRepository.saveRefreshToken({
    userId: user.id,
    tokenHash: hashToken(refreshToken),
    expiresAt: new Date(Date.now() + envConfig.jwt.refreshTokenExpiresIn * 1000),
    ...userAgent,
  });

  await authRepository.updateLastLogin(user.id);

  return createSuccessResponse({
    code: HTTP_STATUS.OK,
    message: 'Login successful.',
    payload: {
      accessToken,
      refreshToken,
      user: {
        id: user.id,
        email: user.email,
        username: user.username,
      },
    },
  });
};

const refresh = async (refreshToken: string, userAgent: userAgentInfo) => {
  try {
    verifyRefreshToken(refreshToken);
  } catch {
    return createFailResponse({
      code: HTTP_STATUS.UNAUTHORIZED,
      message: 'Invalid refresh token.',
    });
  }

  const tokenHash = hashToken(refreshToken);
  const storedToken = await authRepository.findRefreshToken(tokenHash);

  if (!storedToken) {
    return createFailResponse({
      code: HTTP_STATUS.UNAUTHORIZED,
      message: 'Invalid refresh token.',
    });
  }

  if (storedToken.expiresAt < new Date()) {
    return createFailResponse({
      code: HTTP_STATUS.UNAUTHORIZED,
      message: 'Refresh token expired.',
    });
  }

  const user = storedToken.user;

  if (user.status !== USER_STATUS.ACTIVE) {
    return createFailResponse({
      code: HTTP_STATUS.FORBIDDEN,
      message: 'Your account is unavailable.',
    });
  }

  const accessToken = generateAccessToken(user.id, user.email);
  const newRefreshToken = generateRefreshToken(user.id, user.email);

  await authRepository.updateRefreshToken({
    userId: user.id,
    tokenHash: hashToken(newRefreshToken),
    expiresAt: new Date(Date.now() + envConfig.jwt.refreshTokenExpiresIn * 1000),
    ...userAgent,
  });

  return createSuccessResponse({
    code: HTTP_STATUS.OK,
    message: 'Tokens refreshed successfully.',
    payload: {
      accessToken,
      refreshToken: newRefreshToken,
      user: {
        id: user.id,
        email: user.email,
        username: user.username,
      },
    },
  });
};

const getMe = async (userId: string) => {
  const user = await authRepository.getUserById(userId);

  return createSuccessResponse({
    message: 'User profile.',
    payload: {
      id: user!.id,
      email: user!.email,
      username: user!.username,
    },
  });
};

const forgotPassword = async (email: string) => {
  const user = await authRepository.findUserByEmail(email);

  if (!user) {
    return createSuccessResponse({
      message: 'A password reset link has been sent to the provided email address.',
    });
  }

  const token = generateRandomToken();

  await authRepository.savePasswordResetToken({
    userId: user.id,
    tokenHash: hashToken(token),
    expiresAt: new Date(Date.now() + envConfig.passwordResetExpiresIn * 1000),
  });

  await emailService.sendPasswordResetEmail(user.email, token);

  return createSuccessResponse({
    message: 'A password reset link has been sent to the provided email address.',
  });
};

const resetPassword = async (token: string, password: string) => {
  const hashed = hashToken(token);

  const reset = await authRepository.findPasswordResetToken(hashed);

  if (!reset || reset.expiresAt < new Date()) {
    return createFailResponse({
      code: HTTP_STATUS.BAD_REQUEST,
      message: 'Invalid or expired reset token.',
    });
  }

  await authRepository.updatePassword(reset.user.id, await hashPassword(password));

  await authRepository.deletePasswordResetToken(reset.user.id);

  await authRepository.deleteRefreshToken(reset.user.id);

  return createSuccessResponse({
    message: 'Password reset successfully.',
  });
};

const logout = async (userId: string, refreshToken: string) => {
  try {
    verifyRefreshToken(refreshToken);
  } catch {
    return createFailResponse({
      code: HTTP_STATUS.UNAUTHORIZED,
      message: 'Invalid refresh token.',
    });
  }

  const tokenHash = hashToken(refreshToken);

  const storedToken = await authRepository.findRefreshToken(tokenHash);

  if (!storedToken) {
    return createSuccessResponse({
      message: 'Logged out successfully.',
    });
  }

  if (storedToken.userId !== userId) {
    return createFailResponse({
      code: HTTP_STATUS.UNAUTHORIZED,
      message: 'Invalid refresh token.',
    });
  }

  await authRepository.deleteRefreshToken(userId);

  return createSuccessResponse({
    message: 'Logged out successfully.',
  });
};

const authService = {
  register,
  login,
  refresh,
  getMe,
  forgotPassword,
  resetPassword,
  logout,
};

export default authService;
