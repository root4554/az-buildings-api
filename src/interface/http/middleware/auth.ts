import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../../../application/services/jwtService.js';
import { UserPrismaRepository } from '../../../infrastructure/prisma/UserPrismaRepository.js';

const userRepo = new UserPrismaRepository();

export async function authMiddleware(req: Request, res: Response, next: NextFunction) {
  // Allow tests to bypass authentication entirely
  if (process.env.SKIP_AUTH === 'true') return next();
  try {
    const header = req.headers['authorization'];
    if (!header || !header.startsWith('Bearer ')) return res.status(401).json({ error: 'UNAUTHORIZED' });
    const token = header.substring(7);
    const payload: any = verifyToken(token);
    if (!payload?.sub) return res.status(401).json({ error: 'UNAUTHORIZED' });
    const user = await userRepo.findById(payload.sub);
    if (!user) return res.status(401).json({ error: 'UNAUTHORIZED' });
    (req as any).user = user; // attach for downstream
    next();
  } catch (e) {
    return res.status(401).json({ error: 'UNAUTHORIZED' });
  }
}
