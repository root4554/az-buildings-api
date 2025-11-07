import crypto from 'crypto';

const defaultDays = Number(process.env.REFRESH_TOKEN_DAYS || 7);

export function generateRefreshTokenString() {
  return crypto.randomBytes(48).toString('hex');
}

export function calcRefreshTokenExpiry(days = defaultDays) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d;
}
