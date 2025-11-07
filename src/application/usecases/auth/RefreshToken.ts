import { prisma } from "../../../infrastructure/prisma/client";
import { signToken } from "../../services/jwtService";
import { calcRefreshTokenExpiry, generateRefreshTokenString } from "../../services/refreshTokenService";

export class RefreshTokenUseCase {
  async execute(refreshToken: string) {
    const existing = await prisma.refreshToken.findUnique({ where: { token: refreshToken } });
    if (!existing || existing.revokedAt) throw new Error('INVALID_REFRESH_TOKEN');
    if (existing.expiresAt.getTime() < Date.now()) throw new Error('EXPIRED_REFRESH_TOKEN');

    const user = await prisma.user.findUnique({ where: { id: existing.userId } });
    if (!user) throw new Error('INVALID_REFRESH_TOKEN');

    // rotate: revoke old, create new
    const newTokenValue = generateRefreshTokenString();
    const expiresAt = calcRefreshTokenExpiry();
  const newToken = await prisma.$transaction(async (tx: any) => {
      const created = await tx.refreshToken.create({ data: { token: newTokenValue, userId: user.id, expiresAt } });
      await tx.refreshToken.update({ where: { id: existing.id }, data: { revokedAt: new Date(), replacedBy: created.id } });
      return created;
    });

    const accessToken = signToken({ sub: user.id, email: user.email });
    return { token: accessToken, refreshToken: newToken.token };
  }
}
