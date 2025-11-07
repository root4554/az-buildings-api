import { UserRepository } from '../../../domain/repositories/UserRepository.js';
import { hashPassword } from '../../services/passwordService.js';
import { updateUserSchema } from './UserSchemas.js';

export class UpdateUserUseCase {
  constructor(private readonly repo: UserRepository) {}
  async execute(id: string, input: unknown) {
    const data = updateUserSchema.parse(input);
    const password = data.password ? await hashPassword(data.password) : '';
    const updated = await this.repo.update(id, { 
      email: data.email ?? '', 
      name: data.name, 
      lastName: data.lastName ?? '', 
      roleId: data.roleId ?? '', 
      password 
    });
    return updated;
  }
}
