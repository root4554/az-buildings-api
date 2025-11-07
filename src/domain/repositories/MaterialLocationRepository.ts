import { MaterialLocation } from '../entities/MaterialLocation.js';
import { BaseRepository } from './BaseRepository.js';

export interface CreateMaterialLocationDTO { materialId: string; locationId: string; quantity: number }
export interface UpdateMaterialLocationDTO { quantity?: number }
export interface MaterialLocationFilter { materialId?: string; locationId?: string }
export interface FindByMaterialIdAndLocationIdDTO { materialId: string; locationId: string }

export interface MaterialLocationRepository extends BaseRepository<MaterialLocation, CreateMaterialLocationDTO, UpdateMaterialLocationDTO, MaterialLocationFilter> {
    findByMaterialIdAndLocationId(data: FindByMaterialIdAndLocationIdDTO): Promise<MaterialLocation | null>;
}
