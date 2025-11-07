import { prisma } from './client.js';
import { UserRepository, CreateUserDTO, UpdateUserDTO } from '../../domain/repositories/UserRepository.js';
import { User } from '../../domain/entities/User.js';

export class UserPrismaRepository implements UserRepository {
  async create(data: CreateUserDTO): Promise<User> {
    return prisma.user.create({ data, include: { role: true } as any }) as any;
  }
  async findById(id: string): Promise<User | null> {
    return prisma.user.findUnique({ where: { id }, include: { role: true } as any }) as any;
  }
  async findByEmail(email: string): Promise<User | null> {
    return prisma.user.findUnique({ where: { email }, include: { role: true } as any }) as any;
  }
  async findMany(): Promise<User[]> {
    return prisma.user.findMany({ include: { role: true } as any }) as any;
  }
  async update(id: string, data: UpdateUserDTO): Promise<User> {
    return prisma.user.update({
      where: { id },
      data,
      include: { role: true }
    }) as any;
  }
  async delete(id: string): Promise<void> {
    await prisma.user.delete({ where: { id } });
  }
}
