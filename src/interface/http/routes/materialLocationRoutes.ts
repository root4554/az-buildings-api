import { Router, Request, Response, NextFunction } from 'express';
import { authMiddleware } from '../middleware/auth.js';
import { MaterialPrismaRepository } from '../../../infrastructure/prisma/MaterialPrismaRepository.js';
import { LocationPrismaRepository } from '../../../infrastructure/prisma/LocationPrismaRepository.js';
import { MaterialLocationPrismaRepository } from '../../../infrastructure/prisma/MaterialLocationPrismaRepository.js';
import { CreateMaterialLocationUseCase } from '../../../application/usecases/materialLocation/CreateMaterialLocationUseCase.js';
import { UpdateMaterialLocationUseCase } from '../../../application/usecases/materialLocation/UpdateMaterialLocationUseCase.js';

// Repositories
const materialRepo = new MaterialPrismaRepository();
const locationRepo = new LocationPrismaRepository();
const materialLocationRepo = new MaterialLocationPrismaRepository();

// Use cases
const createUC = new CreateMaterialLocationUseCase(materialRepo, locationRepo, materialLocationRepo);
const updateUC = new UpdateMaterialLocationUseCase(materialRepo, locationRepo, materialLocationRepo);

export const materialLocationRoutes = Router();
materialLocationRoutes.use(authMiddleware);

// Create a material-location association
materialLocationRoutes.post('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const created = await createUC.execute(req.body);
    res.status(201).json(created);
  } catch (e) { next(e); }
});

// List all material locations
materialLocationRoutes.get('/', async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const items = await materialLocationRepo.findMany();
    res.json(items);
  } catch (e) { next(e); }
});

// Get a single material location (composite key)
materialLocationRoutes.get('/:materialId/:locationId', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { materialId, locationId } = req.params;
    const item = await materialLocationRepo.findByMaterialIdAndLocationId({ materialId, locationId });
    if (!item) return res.status(404).end();
    res.json(item);
  } catch (e) { next(e); }
});

// Update quantity for a material location (composite key encoded as materialId:locationId)
materialLocationRoutes.put('/:materialId/:locationId', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { materialId, locationId } = req.params;
    const compositeId = `${materialId}:${locationId}`;
    const updated = await updateUC.execute(compositeId, req.body);
    res.json(updated);
  } catch (e: any) {
    if (e?.message === 'INVALID_MATERIAL_LOCATION_ID') return res.status(400).json({ error: 'INVALID_ID' });
    next(e);
  }
});

// Delete association
materialLocationRoutes.delete('/:materialId/:locationId', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { materialId, locationId } = req.params;
    const compositeId = `${materialId}:${locationId}`;
    await materialLocationRepo.delete(compositeId);
    res.status(204).end();
  } catch (e: any) {
    if (e?.message === 'INVALID_MATERIAL_LOCATION_ID') return res.status(400).json({ error: 'INVALID_ID' });
    next(e);
  }
});
