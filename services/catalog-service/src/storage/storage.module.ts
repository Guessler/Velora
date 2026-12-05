import { Module } from '@nestjs/common';
import { S3Service } from './s3.service.js';
import { UploadController } from './upload.controller.js';

@Module({
  controllers: [UploadController],
  providers: [S3Service],
  exports: [S3Service],
})
export class StorageModule {}
