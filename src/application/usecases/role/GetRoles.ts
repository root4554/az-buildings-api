import { RoleRepository } from '../../../domain/repositories/RoleRepository.js';

export class GetRolesUseCase {
  constructor(private readonly repo: RoleRepository) {}
  async execute() { return this.repo.findMany(); }
}
