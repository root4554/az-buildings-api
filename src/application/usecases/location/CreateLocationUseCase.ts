import { z } from 'zod';
import { LocationRepository } from '../../../domain/repositories/LocationRepository.js';

const createLocationSchema = z.object({ name: z.string().min(1), address: z.string().optional() });

export class CreateLocationUseCase {
  constructor(private repo: LocationRepository) {}
  async execute(input: unknown) {
    const data = createLocationSchema.parse(input);
    return this.repo.create(data);
  }
}
