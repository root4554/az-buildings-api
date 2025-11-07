import { Router } from 'express';
import { UserPrismaRepository } from '../../../infrastructure/prisma/UserPrismaRepository.js';
import { CreateUserUseCase } from '../../../application/usecases/user/CreateUser.js';
import { ListUsersUseCase } from '../../../application/usecases/user/ListUsers.js';
import { GetUserUseCase } from '../../../application/usecases/user/GetUser.js';
import { DeleteUserUseCase } from '../../../application/usecases/user/DeleteUser.js';
import { UpdateUserUseCase } from '../../../application/usecases/user/UpdateUser.js';

const repo = new UserPrismaRepository();
const createUC = new CreateUserUseCase(repo);
const listUC = new ListUsersUseCase(repo);
const getUC = new GetUserUseCase(repo);
const updateUC = new UpdateUserUseCase(repo);
const deleteUC = new DeleteUserUseCase(repo);

function sanitize(user: any) {
	if (!user) return user;
	const { password, role, ...rest } = user;
	return { ...rest, role: role?.name };
}

export const userRouter = Router();
userRouter.post('/', async (req, res, next) => { try { const u = await createUC.execute(req.body); res.status(201).json(sanitize(u)); } catch (e) { next(e); } });
userRouter.get('/', async (_req, res, next) => { try { const users = await listUC.execute(); res.json(users.map(sanitize)); } catch (e) { next(e); } });
userRouter.get('/:id', async (req, res, next) => { try { const u = await getUC.execute(req.params.id); if (!u) return res.status(404).end(); res.json(sanitize(u)); } catch (e) { next(e); } });
userRouter.put('/:id', async (req, res, next) => { try { const u = await updateUC.execute(req.params.id, req.body); res.json(u); } catch (e) { next(e); } });
userRouter.delete('/:id', async (req, res, next) => { try { await deleteUC.execute(req.params.id); res.status(204).end(); } catch (e) { next(e); } });
