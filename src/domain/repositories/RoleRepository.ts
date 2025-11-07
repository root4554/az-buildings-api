import { BaseRepository } from './BaseRepository.js';
import { Role } from '../entities/User.js';

export interface CreateRoleDTO { name: string }
export interface UpdateRoleDTO { name: string }

export interface RoleRepository extends BaseRepository<Role, CreateRoleDTO, UpdateRoleDTO, any> {}
