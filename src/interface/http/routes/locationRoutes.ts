import { Router, Request, Response, NextFunction } from 'express';
import { LocationPrismaRepository } from '../../../infrastructure/prisma/LocationPrismaRepository.js';
import { authMiddleware } from '../middleware/auth.js';
import { CreateLocationUseCase } from '../../../application/usecases/location/CreateLocationUseCase.js';
import { ListLocationsUseCase } from '../../../application/usecases/location/ListLocationsUseCase.js';
import { UpdateLocationUseCase } from '../../../application/usecases/location/UpdateLocationUseCase.js';
import { DeleteLocationUseCase } from '../../../application/usecases/location/DeleteLocationUseCase.js';

const router = Router();
router.use(authMiddleware);

const locationRepo = new LocationPrismaRepository();
const createUC = new CreateLocationUseCase(locationRepo);
const listUC = new ListLocationsUseCase(locationRepo);
const updateUC = new UpdateLocationUseCase(locationRepo);
const deleteUC = new DeleteLocationUseCase(locationRepo);

router.post('/', async (req: Request, res: Response, next: NextFunction) => { try { res.status(201).json(await createUC.execute(req.body)); } catch (e) { next(e); } });
router.get('/', async (_req: Request, res: Response, next: NextFunction) => { try { res.json(await listUC.execute()); } catch (e) { next(e); } });
router.get('/:id', async (req: Request, res: Response, next: NextFunction) => { try { const r = await locationRepo.findById(req.params.id); if (!r) return res.status(404).end(); res.json(r); } catch (e) { next(e); } });
router.put('/:id', async (req: Request, res: Response, next: NextFunction) => { try { res.json(await updateUC.execute(req.params.id, req.body)); } catch (e) { next(e); } });
router.delete('/:id', async (req: Request, res: Response, next: NextFunction) => { try { await deleteUC.execute(req.params.id); res.status(204).end(); } catch (e) { next(e); } });

export { router as locationRoutes };
