import { UserRepository } from '../../../domain/repositories/UserRepository.js';

export class GetUserUseCase {
  constructor(private readonly repo: UserRepository) {}
  async execute(id: string) { return this.repo.findById(id); }
}
