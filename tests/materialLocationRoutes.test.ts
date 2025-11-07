import express from 'express';
import request from 'supertest';

// Bypass auth
process.env.SKIP_AUTH = 'true';
import { materialLocationRoutes } from '../src/interface/http/routes/materialLocationRoutes';

// Mock repos used inside routes & use cases
jest.mock('../src/infrastructure/prisma/MaterialPrismaRepository.ts', () => ({
  MaterialPrismaRepository: class { async findById(id: string) { return { id, name: 'Steel', type: 'metal', description: null, quantity: 100, createdAt: new Date(), updatedAt: new Date() }; } }
}));
jest.mock('../src/infrastructure/prisma/LocationPrismaRepository.ts', () => ({
  LocationPrismaRepository: class { async findById(id: string) { return { id, name: id === 'loc-warehouse' ? 'Warehouse' : 'Site A', createdAt: new Date(), updatedAt: new Date() }; } async findByName({ name }: any) { return { id: 'loc-warehouse', name, createdAt: new Date(), updatedAt: new Date() }; } }
}));
jest.mock('../src/infrastructure/prisma/MaterialLocationPrismaRepository.ts', () => ({
  MaterialLocationPrismaRepository: class {
    private store: any[] = [];
    async create(data: any) { const rec = { ...data, material: { id: data.materialId }, location: { id: data.locationId }, createdAt: new Date(), updatedAt: new Date() }; this.store.push(rec); return rec; }
    async findMany() { return this.store; }
    async findByMaterialIdAndLocationId({ materialId, locationId }: any) { return this.store.find(r => r.materialId === materialId && r.locationId === locationId) || null; }
    async update(id: string, data: any) { const [materialId, locationId] = id.split(':'); const rec = this.store.find(r => r.materialId === materialId && r.locationId === locationId); if (!rec) throw new Error('NOT_FOUND'); Object.assign(rec, data); return rec; }
    async delete(id: string) { const [materialId, locationId] = id.split(':'); this.store = this.store.filter(r => !(r.materialId === materialId && r.locationId === locationId)); }
  }
}));

describe('materialLocationRoutes', () => {
  const app = express();
  app.use(express.json());
  app.use('/material-locations', materialLocationRoutes);

  it('creates and lists material locations', async () => {
    const createRes = await request(app).post('/material-locations').send({ materialId: 'mat-1', locationId: 'loc-1', quantity: 5 }).expect(201);
    expect(createRes.body.materialId).toBe('mat-1');
    const listRes = await request(app).get('/material-locations').expect(200);
    expect(listRes.body.length).toBeGreaterThanOrEqual(1);
  });

  it('gets single material location by composite params', async () => {
    await request(app).post('/material-locations').send({ materialId: 'mat-2', locationId: 'loc-2', quantity: 10 }).expect(201);
    const getRes = await request(app).get('/material-locations/mat-2/loc-2').expect(200);
    expect(getRes.body.quantity).toBe(10);
  });
});
