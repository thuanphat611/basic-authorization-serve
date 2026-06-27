import type { JwtPayload } from '../utils/jwtUtil.js';

declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}

export {};
