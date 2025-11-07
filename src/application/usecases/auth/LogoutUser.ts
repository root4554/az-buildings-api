import { prisma } from '../../../infrastructure/prisma/client.js';

export class LogoutUserUseCase {
  async execute(refreshToken: string) {
    const existing = await prisma.refreshToken.findUnique({ where: { token: refreshToken } });
    if (!existing) return { success: true }; // idempotent
    if (existing.revokedAt) return { success: true };
    await prisma.refreshToken.update({ where: { id: existing.id }, data: { revokedAt: new Date() } });
    return { success: true };
  }
}
