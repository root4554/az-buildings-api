import { MaterialRepository } from "../../../domain/repositories/MaterialRepository";
import { updateMaterialSchema } from "./MaterialSchemas";

export class UpdateMaterialUseCase {
    constructor(private repo: MaterialRepository) {}
    async execute(id: string, input: unknown) {
        const data = updateMaterialSchema.parse(input);
        return this.repo.update(id, data);
    }
}
