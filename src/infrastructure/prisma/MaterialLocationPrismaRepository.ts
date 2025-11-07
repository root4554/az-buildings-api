import { prisma } from './client.js';
import { CreateMaterialLocationDTO, MaterialLocationRepository } from '../../domain/repositories/MaterialLocationRepository.js';
import { MaterialLocation } from '../../domain/entities/MaterialLocation.js';

// For composite key operations we encode id as `${materialId}:${locationId}`.
function parseCompositeId(id: string): { materialId: string; locationId: string } {
  const parts = id.split(':');
  if (parts.length !== 2 || !parts[0] || !parts[1]) throw new Error('INVALID_MATERIAL_LOCATION_ID');
  const [materialId, locationId] = parts;
  return { materialId, locationId };
}

export class MaterialLocationPrismaRepository implements MaterialLocationRepository {
  async create(data: CreateMaterialLocationDTO): Promise<MaterialLocation> {
    return prisma.materialLocation.create({
      data,
      include: { material: true, location: true }
    });
  }

  async findById(id: string): Promise<MaterialLocation | null> {
    const { materialId, locationId } = parseCompositeId(id);
    return prisma.materialLocation.findUnique({
      where: { materialId_locationId: { materialId, locationId } },
      include: { material: true, location: true }
    });
  }

  async findMany(): Promise<MaterialLocation[]> {
    return prisma.materialLocation.findMany({ include: { material: true, location: true } });
  }

  async update(id: string, data: { quantity?: number }): Promise<MaterialLocation> {
    const { materialId, locationId } = parseCompositeId(id);
    return prisma.materialLocation.update({
      where: { materialId_locationId: { materialId, locationId } },
      data,
      include: { material: true, location: true }
    });
  }

  async delete(id: string): Promise<void> {
    const { materialId, locationId } = parseCompositeId(id);
    await prisma.materialLocation.delete({
      where: { materialId_locationId: { materialId, locationId } }
    });
  }

  async findByMaterialIdAndLocationId(data: { materialId: string; locationId: string }): Promise<MaterialLocation | null> {
    return prisma.materialLocation.findUnique({
      where: { materialId_locationId: { materialId: data.materialId, locationId: data.locationId } },
      include: { material: true, location: true }
    });
  }
}
