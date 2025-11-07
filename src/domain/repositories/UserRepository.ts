import { BaseRepository } from './BaseRepository.js';
import { User } from '../entities/User.js';

// roleId optional: omit it entirely when not assigning a role (avoid passing null)
export interface CreateUserDTO { email: string; password: string; name: string; lastName: string; roleId: string }
export interface UpdateUserDTO { email: string; password: string; name?: string; lastName: string; roleId: string }
export interface UserFilter { email?: string }

export interface UserRepository extends BaseRepository<User, CreateUserDTO, UpdateUserDTO, UserFilter> {
  findByEmail(email: string): Promise<User | null>;
}
