import express from 'express';
import request from 'supertest';
import { Router } from 'express';

// Bypass auth via env flag
process.env.SKIP_AUTH = 'true';
import { materialRoutes } from '../src/interface/http/routes/materialRoutes';

// Mock MaterialPrismaRepository used inside route file to control output
jest.mock('../src/infrastructure/prisma/MaterialPrismaRepository.ts', () => {
  return {
    MaterialPrismaRepository: class {
      async create() { throw new Error('not needed'); }
      async findById() { return null; }
      async findMany() {
        return [
          { id: 'm1', name: 'Steel', type: 'metal', description: null, quantity: 10, createdAt: new Date(), updatedAt: new Date(), locations: [] },
          { id: 'm2', name: 'Concrete', type: 'mix', description: 'High strength', quantity: 25, createdAt: new Date(), updatedAt: new Date(), locations: [] }
        ];
      }
      async update() { throw new Error('not needed'); }
      async delete() { throw new Error('not needed'); }
    }
  };
});

describe('GET /materials', () => {
  const app = express();
  app.use(express.json());
  // Mount at /materials like server does
  app.use('/materials', materialRoutes as Router);

  it('returns list of materials', async () => {
    const res = await request(app).get('/materials').expect(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body).toHaveLength(2);
    expect(res.body[0].name).toBe('Steel');
  });
});
