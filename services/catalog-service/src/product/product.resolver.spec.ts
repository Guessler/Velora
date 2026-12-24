import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { JwtService } from '@nestjs/jwt';
import { RolesGuard } from '../auth/role.guard.js';
import { Brand } from '../brand/model/brand.model.js';
import { Category } from '../category/model/category.model.js';
import { S3Service } from '../storage/s3.service.js';
import { TranslateService } from '../translation/translation.service.js';
import { ProductImage } from './model/product-image.entity.js';
import { Product } from './model/product.model.js';
import { ProductResolver } from './product.resolver.js';
import { ProductService } from './product.service.js';

describe('ProductResolver', () => {
  let resolver: ProductResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProductResolver,
        ProductService,
        { provide: getRepositoryToken(Product), useValue: {} },
        { provide: getRepositoryToken(ProductImage), useValue: {} },
        { provide: getRepositoryToken(Brand), useValue: {} },
        { provide: getRepositoryToken(Category), useValue: {} },
        { provide: S3Service, useValue: {} },
        { provide: TranslateService, useValue: {} },
        { provide: JwtService, useValue: {} },
      ],
    })
      .overrideGuard(RolesGuard)
      .useValue({ canActivate: () => true })
      .compile();

    resolver = module.get<ProductResolver>(ProductResolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
