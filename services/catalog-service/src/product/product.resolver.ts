import {
  Args,
  Context,
  Mutation,
  Parent,
  Query,
  ResolveField,
  Resolver,
} from '@nestjs/graphql';
import { ProductService } from './product.service.js';
import { Product } from './model/product.model.js';
import { CreateProductInput } from './dto/create-product.input.js';
import { UpdateProductInput } from './dto/update-product.input.js';
import { UseGuards } from '@nestjs/common';
import { RolesGuard, type AuthUser } from '../auth/role.guard.js';
import { PaginationDto } from './dto/pagination.dto.js';
import { ProductImage } from './model/product-image.entity.js';
import { S3Service } from '../storage/s3.service.js';

@Resolver(() => Product)
export class ProductResolver {
  constructor(
    private readonly productService: ProductService,
    private readonly s3Service: S3Service,
  ) {}

  @ResolveField(() => [ProductImage])
  async images(@Parent() product: Product) {
    const sortedImages = [...(product.images ?? [])].sort((a, b) => {
      const positionDiff = (a.position ?? 0) - (b.position ?? 0);
      if (positionDiff !== 0) return positionDiff;
      return a.id.localeCompare(b.id);
    });

    return Promise.all(
      sortedImages.map(async (image) => ({
        id: image.id,
        key: image.key,
        position: image.position ?? 0,
        url: await this.s3Service.getSignedUrl(image.key),
      })),
    );
  }

  @Query(() => [Product], { name: 'products' })
  async getProducts(@Args() paginationDto: PaginationDto) {
    return this.productService.findAll(paginationDto);
  }

  @Query(() => Product, { name: 'product', nullable: true })
  async getProduct(@Args('id') id: string) {
    return this.productService.findOneById(id);
  }

  @UseGuards(RolesGuard)
  @Mutation(() => Product)
  async createProduct(
    @Args('input') input: CreateProductInput,
    @Context('req') req: { user: AuthUser },
  ) {
    return this.productService.create(input, req.user);
  }

  @UseGuards(RolesGuard)
  @Mutation(() => Product)
  async updateProduct(
    @Args('id') id: string,
    @Args('input') input: UpdateProductInput,
    @Context('req') req: { user: AuthUser },
  ) {
    return this.productService.update(id, input, req.user);
  }

  @UseGuards(RolesGuard)
  @Mutation(() => Boolean)
  async deleteProduct(
    @Args('id') id: string,
    @Context('req') req: { user: AuthUser },
  ) {
    return this.productService.remove(id, req.user);
  }
}
