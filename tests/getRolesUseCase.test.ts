import { GetRolesUseCase } from '../src/application/usecases/role/GetRoles';
import { Role } from '../src/domain/entities/User';
import { RoleRepository } from '../src/domain/repositories/RoleRepository';

class MockRoleRepo implements RoleRepository {
  private roles: Role[] = [
    { id: 'r1', name: 'ADMIN', createdAt: new Date(), updatedAt: new Date() },
    { id: 'r2', name: 'USER', createdAt: new Date(), updatedAt: new Date() }
  ];
  async create(data: { name: string }): Promise<Role> {
    const role: Role = { id: `mock-${Date.now()}`, name: data.name, createdAt: new Date(), updatedAt: new Date() };
    this.roles.push(role);
    return role;
  }
  async findById(id: string): Promise<Role | null> { return this.roles.find(r => r.id === id) || null; }
  async findMany(): Promise<Role[]> { return this.roles; }
  async update(id: string, data: { name: string }): Promise<Role> {
    const idx = this.roles.findIndex(r => r.id === id);
    if (idx === -1) throw new Error('not found');
    this.roles[idx] = { ...this.roles[idx], name: data.name, updatedAt: new Date() };
    return this.roles[idx];
  }
  async delete(id: string): Promise<void> { this.roles = this.roles.filter(r => r.id !== id); }
}

describe('GetRolesUseCase', () => {
  it('returns all roles', async () => {
    const repo = new MockRoleRepo();
    const uc = new GetRolesUseCase(repo);
    const roles = await uc.execute();
    expect(roles).toHaveLength(2);
    expect(roles.map(r => r.name)).toEqual(['ADMIN','USER']);
  });
});
