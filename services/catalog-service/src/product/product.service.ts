import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateProductInput } from './dto/create-product.input.js';
import { Product } from './model/product.model.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UpdateProductInput } from './dto/update-product.input.js';
import { assertOwner, type AuthUser } from '../auth/role.guard.js';
import { PaginationDto } from './dto/pagination.dto.js';
import { S3Service } from '../storage/s3.service.js';
import { ProductImage } from './model/product-image.entity.js';
import { TranslateService } from '../translation/translation.service.js';
import { Brand } from '../brand/model/brand.model.js';
import { Category } from '../category/model/category.model.js';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product)
    private readonly products: Repository<Product>,
    private readonly s3Service: S3Service,
    @InjectRepository(ProductImage)
    private readonly productImages: Repository<ProductImage>,
    @InjectRepository(Brand)
    private readonly brands: Repository<Brand>,
    @InjectRepository(Category)
    private readonly categories: Repository<Category>,
    private readonly translateService: TranslateService
  ) {}

  private async assertBrandExists(brandId?: string | null) {
    if (!brandId) return;

    const exists = await this.brands.existsBy({ id: brandId });

    if (!exists) {
      throw new NotFoundException(`Brand ${brandId} not found`);
    }
  }

  private async assertCategoryExists(categoryId?: string | null) {
    if (!categoryId) return;

    const exists = await this.categories.existsBy({ id: categoryId });

    if (!exists) {
      throw new NotFoundException(`Category ${categoryId} not found`);
    }
  }

  async findAll(paginationDto: PaginationDto): Promise<Product[]> {
    const { limit = 100, offset = 0 } = paginationDto;

    return this.products.find({
      take: limit,
      skip: offset,
      order: { id: 'ASC' },
      relations: {
        images: true,
        brand: true,
        category: true,
      },
    });
  }

  async findOneById(id: string) {
    const product = await this.products.findOne({
      where: { id },
      relations: { images: true, brand: true, category: true },
    });

    if (!product) {
      throw new NotFoundException(`Product ${id} not found`);
    }

    return product;
  }

  async create(input: CreateProductInput, user: AuthUser) {
    const { imageKeys, ...productData } = input;

    if (!productData.brandId) {
      throw new BadRequestException('brandId is required');
    }

    if (!productData.categoryId) {
      throw new BadRequestException('categoryId is required');
    }

    await this.assertBrandExists(productData.brandId);
    await this.assertCategoryExists(productData.categoryId);

    const titleEn = this.translateService.translateToEn(input.title);
    const product = this.products.create({
      ...productData,
      titleEn,
      sellerId: user.sub,
      images: (imageKeys ?? []).map((key, index) =>
        this.productImages.create({ key, position: index }),
      ),
    });

    const saved = await this.products.save(product);

    return this.findOneById(saved.id);
  }

  async update(id: string, input: UpdateProductInput, user: AuthUser) {
    const product = await this.findOneById(id);
    assertOwner(product.sellerId, user);

    const { imageKeys, ...productData } = input;

    if (productData.brandId !== undefined) {
      await this.assertBrandExists(productData.brandId);
    }

    if (productData.categoryId !== undefined) {
      await this.assertCategoryExists(productData.categoryId);
    }

    if (productData.title !== undefined && productData.title !== product.title) {
      product.titleEn = this.translateService.translateToEn(productData.title);
    }

    Object.assign(product, productData);

    if (imageKeys !== undefined) {
      product.images = imageKeys.map((key, index) =>
        this.productImages.create({ key, position: index }),
      );
    }

    await this.products.save(product);

    return this.findOneById(id);
  }

  async remove(id: string, user: AuthUser) {
    const product = await this.findOneById(id);
    assertOwner(product.sellerId, user);

    for (const image of product.images) {
      await this.s3Service.deleteFile(image.key);
    }

    await this.products.remove(product);

    return true;
  }
}
