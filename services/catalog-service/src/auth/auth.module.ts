import { Module } from '@nestjs/common';
import { AuthServiceClient } from './auth-service.client.js';

@Module({
  providers: [AuthServiceClient],
  exports: [AuthServiceClient],
})
export class AuthClientModule {}
