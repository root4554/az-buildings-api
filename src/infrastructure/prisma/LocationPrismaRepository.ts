import { prisma } from './client.js';
import { LocationRepository, CreateLocationDTO, UpdateLocationDTO, FindLocationByNameDTO } from '../../domain/repositories/LocationRepository.js';
import { Location } from '../../domain/entities/Location.js';

export class LocationPrismaRepository implements LocationRepository {
  async create(data: CreateLocationDTO): Promise<Location> {
    return prisma.location.create({ data });
  }
  async findById(id: string): Promise<Location | null> {
    return prisma.location.findUnique({ where: { id }, include: { materials: { include: { material: true, location: true } } } }) as any;
  }
  async findMany(): Promise<Location[]> {
    return prisma.location.findMany({ include: { materials: { include: { material: true, location: true } } } }) as any;
  }
  async update(id: string, data: UpdateLocationDTO): Promise<Location> {
    return prisma.location.update({ where: { id }, data }) as any;
  }
  async delete(id: string): Promise<void> { await prisma.location.delete({ where: { id } }); }
  async findByName(data: FindLocationByNameDTO): Promise<Location | null> {
    return prisma.location.findUnique({ where: { name: data.name }, include: { materials: { include: { material: true, location: true } } } }) as any;
  }
}
