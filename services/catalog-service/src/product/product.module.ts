import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from './model/product.model.js';
import { ProductImage } from './model/product-image.entity.js';
import { ProductService } from './product.service.js';
import { ProductResolver } from './product.resolver.js';
import { StorageModule } from '../storage/storage.module.js';
import { TranslateService } from '../translation/translation.service.js';
import { Brand } from '../brand/model/brand.model.js';
import { Category } from '../category/model/category.model.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([Product, ProductImage, Brand, Category]),
    StorageModule,
  ],
  providers: [ProductResolver, ProductService, TranslateService],
})
export class ProductModule {}
