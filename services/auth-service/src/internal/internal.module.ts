import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../user/entities/user.entity.js';
import { InternalController } from './internal.controller.js';
import { InternalService } from './internal.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  controllers: [InternalController],
  providers: [InternalService],
})
export class InternalModule {}
