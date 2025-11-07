import { z } from 'zod';
import { LocationRepository } from '../../../domain/repositories/LocationRepository.js';

const updateLocationSchema = z.object({ name: z.string().min(1).optional(), address: z.string().optional() });

export class UpdateLocationUseCase {
  constructor(private repo: LocationRepository) {}
  async execute(id: string, input: unknown) {
    const data = updateLocationSchema.parse(input);
    return this.repo.update(id, data);
  }
}
