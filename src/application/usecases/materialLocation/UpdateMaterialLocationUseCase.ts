import { LocationRepository } from "../../../domain/repositories/LocationRepository";
import { MaterialRepository } from "../../../domain/repositories/MaterialRepository";
import { MaterialLocationRepository } from "../../../domain/repositories/MaterialLocationRepository";
import { updateMaterialLocationSchema } from "./MaterialLocationSchema";
import { MaterialLocation } from "../../../domain/entities/MaterialLocation";

const WAREHOUSE_LOCATION_NAME = "Warehouse";

export class UpdateMaterialLocationUseCase {
    constructor(
        private readonly materialRepo: MaterialRepository,
        private readonly locationRepo: LocationRepository,
        private readonly materialLocationRepo: MaterialLocationRepository
    ) {}

    async execute(id: string, input: unknown): Promise<MaterialLocation> {
        const data = updateMaterialLocationSchema.parse(input);
        const { materialId, locationId, quantity } = data;

        const location = await this.locationRepo.findById(locationId);
        if (!location) throw new Error('Location not found');

        const material = await this.materialRepo.findById(materialId);
        if (!material) throw new Error('Material not found');

        const warehouseLocation = await this.locationRepo.findByName({name: WAREHOUSE_LOCATION_NAME});
        if (!warehouseLocation) throw new Error('Warehouse location not found');

        const warehouseLocationMaterial = await this.materialLocationRepo.findByMaterialIdAndLocationId({materialId, locationId: warehouseLocation.id});
        const stock = warehouseLocationMaterial?.quantity;
        if (stock && stock < quantity) throw new Error('Insufficient stock in warehouse');
        else if (material.quantity < quantity) throw new Error('Insufficient material stock');

        const updated = await this.materialLocationRepo.update(id, {
            quantity: data.quantity
        });

        return updated;
    }
}