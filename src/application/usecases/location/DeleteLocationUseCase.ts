import { LocationRepository } from '../../../domain/repositories/LocationRepository.js';

export class DeleteLocationUseCase {
  constructor(private repo: LocationRepository) {}
  async execute(id: string) {
    await this.repo.delete(id);
    return { success: true };
  }
}
