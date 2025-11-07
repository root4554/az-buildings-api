import { prisma } from './client.js';
import { RoleRepository, CreateRoleDTO, UpdateRoleDTO } from '../../domain/repositories/RoleRepository.js';
import { Role } from '../../domain/entities/User.js';

export class RolePrismaRepository implements RoleRepository {
  async create(data: CreateRoleDTO): Promise<Role> {
    return prisma.role.create({ data });
  }
  async findById(id: string): Promise<Role | null> {
    return prisma.role.findUnique({ where: { id } });
  }
  async findMany(): Promise<Role[]> {
    return prisma.role.findMany();
  }
  async update(id: string, data: UpdateRoleDTO): Promise<Role> {
    return prisma.role.update({ where: { id }, data });
  }
  async delete(id: string): Promise<void> {
    await prisma.role.delete({ where: { id } });
  }
}
