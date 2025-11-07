import { MaterialRepository } from "../../../domain/repositories/MaterialRepository";

export class GetMaterialUseCase {
    constructor(private repo: MaterialRepository) {}
    async execute(id: string) {
        return this.repo.findById(id);
    }
}
