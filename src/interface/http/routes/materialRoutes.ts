import { Router, Request, Response, NextFunction } from 'express';
import { MaterialPrismaRepository } from '../../../infrastructure/prisma/MaterialPrismaRepository.js';
import { authMiddleware } from '../middleware/auth.js';
import { CreateMaterialUseCase } from '../../../application/usecases/meterial/CreateMaterial.js';
import { DeleteMaterialUseCase } from '../../../application/usecases/meterial/DeleteMaterial.js';
import { GetMaterialUseCase } from '../../../application/usecases/meterial/GetMaterial.js';
import { ListMaterialsUseCase } from '../../../application/usecases/meterial/ListMaterial.js';
import { UpdateMaterialUseCase } from '../../../application/usecases/meterial/UpdateMaterial.js';

const materialRepo = new MaterialPrismaRepository();

const materialRoutes = Router();
materialRoutes.use(authMiddleware);

const createMaterialUC = new CreateMaterialUseCase(materialRepo);
const listMaterialsUC = new ListMaterialsUseCase(materialRepo);
const getMaterialUC = new GetMaterialUseCase(materialRepo);
const updateMaterialUC = new UpdateMaterialUseCase(materialRepo);
const deleteMaterialUC = new DeleteMaterialUseCase(materialRepo);

materialRoutes.post('/', async (req: Request, res: Response, next: NextFunction) => { try { const r = await createMaterialUC.execute(req.body); res.status(201).json(r); } catch (e) { next(e); } });
materialRoutes.get('/', async (_req: Request, res: Response, next: NextFunction) => { try { res.json(await listMaterialsUC.execute()); } catch (e) { next(e); } });
materialRoutes.get('/:id', async (req: Request, res: Response, next: NextFunction) => { try { const r = await getMaterialUC.execute(req.params.id); if (!r) return res.status(404).end(); res.json(r); } catch (e) { next(e); } });
materialRoutes.put('/:id', async (req: Request, res: Response, next: NextFunction) => { try { res.json(await updateMaterialUC.execute(req.params.id, req.body)); } catch (e) { next(e); } });
materialRoutes.delete('/:id', async (req: Request, res: Response, next: NextFunction) => { try { await deleteMaterialUC.execute(req.params.id); res.status(204).end(); } catch (e) { next(e); } });


export { materialRoutes };
