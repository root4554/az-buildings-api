import { z } from 'zod';
import { UserRepository } from '../../../domain/repositories/UserRepository.js';
import { comparePassword } from '../../services/passwordService.js';
import { signToken } from '../../services/jwtService.js';
import { prisma } from '../../../infrastructure/prisma/client.js';
import { generateRefreshTokenString, calcRefreshTokenExpiry } from '../../services/refreshTokenService.js';

const loginSchema = z.object({ email: z.string().email(), password: z.string().min(1) });

export class LoginUserUseCase {
  constructor(private readonly repo: UserRepository) {}
  async execute(input: unknown) {
    const { email, password } = loginSchema.parse(input);
    const user = await this.repo.findByEmail(email);
    if (!user) throw new Error('INVALID_CREDENTIALS');
    let ok: boolean;
    try { ok = await comparePassword(password, user.password); } catch { throw new Error('INVALID_CREDENTIALS'); }
    if (!ok) throw new Error('INVALID_CREDENTIALS');
    const token = signToken({ sub: user.id, email: user.email });
    const refreshTokenString = generateRefreshTokenString();
    const expiresAt = calcRefreshTokenExpiry();
    const refreshToken = await prisma.refreshToken.create({ data: { token: refreshTokenString, userId: user.id, expiresAt } });
    return { token, refreshToken: refreshToken.token, user };
  }
}
