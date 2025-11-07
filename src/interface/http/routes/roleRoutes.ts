import { Router } from 'express';
import { RolePrismaRepository } from '../../../infrastructure/prisma/RolePrismaRepository.js';
import { GetRolesUseCase } from '../../../application/usecases/role/GetRoles.js';

const repo = new RolePrismaRepository();
const getRolesUC = new GetRolesUseCase(repo);

export const roleRoutes = Router();
roleRoutes.get('/', async (_req, res, next) => {
  try {
    const roles = await getRolesUC.execute();
    res.json(roles.map(r => ({ id: r.id, name: r.name })));
  } catch (e) { next(e); }
});
