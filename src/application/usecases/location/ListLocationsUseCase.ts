import { LocationRepository } from '../../../domain/repositories/LocationRepository.js';

export class ListLocationsUseCase {
  constructor(private repo: LocationRepository) {}
  async execute() {
    return this.repo.findMany();
  }
}
