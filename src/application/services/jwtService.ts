import jwt, { SignOptions } from 'jsonwebtoken';

const secret = process.env.JWT_SECRET || 'dev-secret';

export function signToken(payload: string | object | Buffer, expiresIn: SignOptions['expiresIn'] = '1h'): string {
  const options: SignOptions = { expiresIn };
  return jwt.sign(payload, secret, options);
}
export function verifyToken<T = any>(token: string): T {
  return jwt.verify(token, secret) as T;
}
