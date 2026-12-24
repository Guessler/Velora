import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../user/entities/user.entity.js';
import { UserRole } from '../user/enums/user-role.enum.js';

@Injectable()
export class InternalService {
  constructor(
    @InjectRepository(User)
    private readonly users: Repository<User>,
  ) {}

  async setUserRole(userId: string, role: UserRole): Promise<void> {
    const result = await this.users.update({ id: userId }, { role });

    if (!result.affected) {
      throw new NotFoundException(`User ${userId} not found`);
    }
  }
}
