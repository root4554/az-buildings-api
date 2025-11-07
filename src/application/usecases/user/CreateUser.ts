import { UserRepository } from '../../../domain/repositories/UserRepository.js';
import { hashPassword } from '../../services/passwordService.js';
import { createUserSchema } from './UserSchemas.js';

export class CreateUserUseCase {
  constructor(private readonly repo: UserRepository) {}
  async execute(input: unknown) {
    const data = createUserSchema.parse(input);
    const hashed = await hashPassword(data.password);
    const user = await this.repo.create({ 
      email: data.email, 
      name: data.name, 
      password: hashed, 
      lastName: data.lastName ?? '', 
      roleId: data.roleId ?? '' 
    });
    return user;
  }
}
