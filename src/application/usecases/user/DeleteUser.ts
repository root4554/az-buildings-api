import { UserRepository } from '../../../domain/repositories/UserRepository.js';

export class DeleteUserUseCase {
  constructor(private readonly repo: UserRepository) {}
  async execute(id: string) { await this.repo.delete(id); return { success: true }; }
}
