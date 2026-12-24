import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Brand } from '../brand/model/brand.model.js';
import { Category } from '../category/model/category.model.js';
import { S3Service } from '../storage/s3.service.js';
import { TranslateService } from '../translation/translation.service.js';
import { ProductImage } from './model/product-image.entity.js';
import { Product } from './model/product.model.js';
import { ProductService } from './product.service.js';

describe('ProductService', () => {
  let service: ProductService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProductService,
        { provide: getRepositoryToken(Product), useValue: {} },
        { provide: getRepositoryToken(ProductImage), useValue: {} },
        { provide: getRepositoryToken(Brand), useValue: {} },
        { provide: getRepositoryToken(Category), useValue: {} },
        { provide: S3Service, useValue: {} },
        { provide: TranslateService, useValue: {} },
      ],
    }).compile();

    service = module.get<ProductService>(ProductService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
