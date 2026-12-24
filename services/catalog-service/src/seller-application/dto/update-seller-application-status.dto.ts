import { IsEnum } from 'class-validator';
import { SellerApplicationStatus } from '../enums/seller-application-status.enum.js';

export class UpdateSellerApplicationStatusDto {
  @IsEnum(SellerApplicationStatus)
  status: SellerApplicationStatus;
}
