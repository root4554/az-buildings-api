import { BaseRepository } from './BaseRepository.js';
import { Material } from '../entities/Material.js';

export interface CreateMaterialDTO { 
    name: string;
    type: string;
    description?: string | null;
    quantity: number;
}
export interface UpdateMaterialDTO {
    name?: string;
    type?: string;
    description?: string | null;
    quantity?: number;
}
export interface MaterialFilter { name?: string }

export interface MaterialRepository extends BaseRepository<Material, CreateMaterialDTO, UpdateMaterialDTO, MaterialFilter> {}
