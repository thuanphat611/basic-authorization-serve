import jwt from 'jsonwebtoken';

import { envConfig } from '../config/index.js';

interface JwtPayload {
  sub: string;
  email: string;
}

const generateAccessToken = (userId: string, email: string) => {
  return jwt.sign(
    {
      sub: userId,
      email,
    },
    envConfig.jwt.accessTokenSecret,
    {
      expiresIn: envConfig.jwt.accessTokenExpiresIn,
    },
  );
};

const generateRefreshToken = (userId: string, email: string) => {
  return jwt.sign(
    {
      sub: userId,
      email,
    },
    envConfig.jwt.refreshTokenSecret,
    {
      expiresIn: envConfig.jwt.refreshTokenExpiresIn,
    },
  );
};

const verifyAccessToken = (token: string) =>
  jwt.verify(token, envConfig.jwt.accessTokenSecret) as JwtPayload;

const verifyRefreshToken = (token: string) =>
  jwt.verify(token, envConfig.jwt.refreshTokenSecret) as JwtPayload;

export { generateAccessToken, generateRefreshToken, verifyAccessToken, verifyRefreshToken };
