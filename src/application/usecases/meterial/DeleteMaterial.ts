import { MaterialRepository } from "../../../domain/repositories/MaterialRepository";

export class DeleteMaterialUseCase {
    constructor(private repo: MaterialRepository) {}
    async execute(id: string) {
        await this.repo.delete(id);
        return { success: true };
    }
}
