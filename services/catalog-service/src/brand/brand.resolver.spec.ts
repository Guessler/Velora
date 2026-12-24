import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { JwtService } from '@nestjs/jwt';
import { RolesGuard } from '../auth/role.guard.js';
import { BrandResolver } from './brand.resolver.js';
import { Brand } from './model/brand.model.js';
import { BrandService } from './brand.service.js';

describe('BrandResolver', () => {
  let resolver: BrandResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BrandResolver,
        BrandService,
        { provide: getRepositoryToken(Brand), useValue: {} },
        { provide: JwtService, useValue: {} },
      ],
    })
      .overrideGuard(RolesGuard)
      .useValue({ canActivate: () => true })
      .compile();

    resolver = module.get<BrandResolver>(BrandResolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
