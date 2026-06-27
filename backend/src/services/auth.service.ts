import { authRepository } from '../repositories/index.js';
import {
  HTTP_STATUS,
  createFailResponse,
  createSuccessResponse,
  hashPassword,
} from '../utils/index.js';

interface RegisterParams {
  email: string;
  username: string;
  password: string;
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

const authService = {
  register,
};

export default authService;
