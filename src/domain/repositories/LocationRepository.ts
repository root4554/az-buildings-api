import { Location } from '../entities/Location.js';
import { BaseRepository } from './BaseRepository.js';

export interface CreateLocationDTO { name: string; address?: string | null }
export interface UpdateLocationDTO { name?: string; address?: string | null }
export interface LocationFilter { name?: string }

// find location by name
export interface FindLocationByNameDTO { name: string }

export interface LocationRepository extends BaseRepository<Location, CreateLocationDTO, UpdateLocationDTO, LocationFilter> {
    findByName(data: FindLocationByNameDTO): Promise<Location | null>;
}
