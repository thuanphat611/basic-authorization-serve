import crypto from 'node:crypto';

const hashToken = (token: string) => {
  return crypto.createHash('sha256').update(token).digest('hex');
};

const generateRandomToken = () => crypto.randomBytes(32).toString('hex');

export { hashToken, generateRandomToken };
