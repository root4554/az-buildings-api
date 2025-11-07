import { Router } from 'express';
import { LoginUserUseCase } from '../../../application/usecases/auth/LoginUser.js';
import { LogoutUserUseCase } from '../../../application/usecases/auth/LogoutUser.js';
import { RefreshTokenUseCase } from '../../../application/usecases/auth/RefreshToken.js';
import { UserPrismaRepository } from '../../../infrastructure/prisma/UserPrismaRepository.js';

const authRoutes = Router();
const userRepo = new UserPrismaRepository();
const loginUC = new LoginUserUseCase(userRepo);
const refreshUC = new RefreshTokenUseCase();
const logoutUC = new LogoutUserUseCase();

function sanitize(user: any) {
  if (!user) return user;
  const { password, role, ...rest } = user;
  return { ...rest, role: role?.name };
}

authRoutes.post('/login', async (req, res, next) => { try { const { token, user } = await loginUC.execute(req.body); res.json({ token, user: sanitize(user) }); } catch (e: any) { if (e?.message === 'INVALID_CREDENTIALS') return res.status(401).json({ error: 'INVALID_CREDENTIALS' }); next(e); } });

authRoutes.post('/refresh', async (req, res, next) => { try { const { refreshToken } = req.body || {}; if (!refreshToken) return res.status(400).json({ error: 'MISSING_REFRESH_TOKEN' }); const out = await refreshUC.execute(refreshToken); res.json(out); } catch (e: any) { if (['INVALID_REFRESH_TOKEN','EXPIRED_REFRESH_TOKEN'].includes(e?.message)) return res.status(401).json({ error: e.message }); next(e); } });

authRoutes.post('/logout', async (req, res, next) => { try { const { refreshToken } = req.body || {}; if (!refreshToken) return res.status(400).json({ error: 'MISSING_REFRESH_TOKEN' }); await logoutUC.execute(refreshToken); res.status(204).end(); } catch (e) { next(e); } });

export { authRoutes };
