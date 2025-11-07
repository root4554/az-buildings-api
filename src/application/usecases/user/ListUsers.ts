import { UserRepository } from '../../../domain/repositories/UserRepository.js';

export class ListUsersUseCase {
  constructor(private readonly repo: UserRepository) {}
  async execute() { return this.repo.findMany(); }
}
