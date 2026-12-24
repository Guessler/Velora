import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthClientModule } from '../auth/auth.module.js';
import { SellerApplication } from './entities/seller-application.entity.js';
import { SellerApplicationController } from './seller-application.controller.js';
import { SellerApplicationService } from './seller-application.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([SellerApplication]), AuthClientModule],
  controllers: [SellerApplicationController],
  providers: [SellerApplicationService],
  exports: [SellerApplicationService],
})
export class SellerApplicationModule {}
