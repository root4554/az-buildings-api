import { prisma } from './client.js';
import { MaterialRepository, CreateMaterialDTO, UpdateMaterialDTO } from '../../domain/repositories/MaterialRepository.js';
import { Material } from '../../domain/entities/Material.js';

export class MaterialPrismaRepository implements MaterialRepository {
  async create(data: CreateMaterialDTO): Promise<Material> {
    return prisma.material.create({ data });
  }
async findById(id: string): Promise<Material | null> {
  return prisma.material.findUnique({
    where: { id },
    include: { locations: { include: { location: true, material: true } } }
  });
}
// ...existing code...
async findMany(): Promise<Material[]> {
  return prisma.material.findMany({
    include: { locations: { include: { location: true, material: true } } }
  });
}
  async update(id: string, data: UpdateMaterialDTO): Promise<Material> {
    return prisma.material.update({ where: { id }, data });
  }
  async delete(id: string): Promise<void> { await prisma.material.delete({ where: { id } }); }
}

// LocationPrismaRepository moved to separate file LocationPrismaRepository.ts

// MaterialLocationPrismaRepository moved to separate file MaterialLocationPrismaRepository.ts

