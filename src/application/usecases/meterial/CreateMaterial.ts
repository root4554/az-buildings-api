import { MaterialRepository} from '../../../domain/repositories/MaterialRepository.js';
import { createMaterialSchema } from './MaterialSchemas.js';

export class CreateMaterialUseCase {
    constructor(private repo: MaterialRepository) {}
    async execute(input: unknown) {
        const data = createMaterialSchema.parse(input);
        return this.repo.create(data);
    }
} 
