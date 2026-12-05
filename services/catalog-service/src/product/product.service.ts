import { Injectable, NotFoundException } from '@nestjs/common';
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
@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product)
    private readonly products: Repository<Product>,
    private readonly s3Service: S3Service,
    @InjectRepository(ProductImage)
    private readonly productImages: Repository<ProductImage>,
    private readonly translateService: TranslateService
  ) {}

  async findAll(paginationDto: PaginationDto): Promise<Product[]> {
    const { limit = 100, offset = 0 } = paginationDto;

    return this.products.find({
      take: limit,
      skip: offset,
      order: { id: 'ASC' },
      relations: {
        images: true,
      },
    });
  }

  async findOneById(id: string) {
    const product = await this.products.findOne({
      where: { id },
      relations: { images: true },
    });

    if (!product) {
      throw new NotFoundException(`Product ${id} not found`);
    }

    return product;
  }

  async create(input: CreateProductInput, user: AuthUser) {
    const { imageKeys, ...productData } = input;
    const titleEn = this.translateService.translateToEn(input.title);
    const product = this.products.create({
      ...productData,
      titleEn,
      sellerId: user.sub,
      images: (imageKeys ?? []).map((key) =>
        this.productImages.create({ key }),
      ),
    });

    const saved = await this.products.save(product);

    return this.findOneById(saved.id);
  }

  async update(id: string, input: UpdateProductInput, user: AuthUser) {
    const product = await this.findOneById(id);
    assertOwner(product.sellerId, user);

    const { imageKeys, ...productData } = input;

    if (productData.title !== undefined && productData.title !== product.title) {
      product.titleEn = this.translateService.translateToEn(productData.title);
    }

    Object.assign(product, productData);

    if (imageKeys !== undefined) {
      product.images = imageKeys.map((key) =>
        this.productImages.create({ key }),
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
