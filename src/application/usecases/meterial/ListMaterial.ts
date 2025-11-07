import { MaterialRepository } from "../../../domain/repositories/MaterialRepository";

export class ListMaterialsUseCase {
    constructor(private repo: MaterialRepository) {}
    async execute() {
        return this.repo.findMany();
     }
}
