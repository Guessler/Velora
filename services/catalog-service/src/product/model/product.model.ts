import {
  Field,
  Float,
  GraphQLISODateTime,
  Int,
  ObjectType,
} from '@nestjs/graphql';
import { GraphQLUUID } from 'graphql-scalars';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { ProductImage } from './product-image.entity.js';
import { Brand } from '../../brand/model/brand.model.js';
import { Category } from '../../category/model/category.model.js';
import type { Relation } from 'typeorm';
@Entity('products')
@ObjectType()
export class Product {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => GraphQLUUID)
  id: string;

  @Column()
  @Field()
  title: string;

  @Column({ type: 'varchar', nullable: true })
  @Field(() => String, { nullable: true })
  titleEn?: string | null;

  @Column('text')
  @Field()
  description: string;

  @Column({ type: 'int', default: 0 })
  @Field(() => Int)
  count: number;

  @Column({
    type: 'numeric',
    precision: 2,
    scale: 1,
    default: 0,
    transformer: { to: (v: number) => v, from: (v: string) => Number(v) },
  })
  @Field(() => Float, { defaultValue: 0 })
  grade: number;

  @Column({ name: 'seller_id', type: 'uuid', nullable: true })
  @Field(() => GraphQLUUID, { nullable: true })
  sellerId: string | null;

  @Column({ name: 'brand_id', type: 'uuid', nullable: true })
  @Field(() => GraphQLUUID, { nullable: true })
  brandId: string | null;

  @ManyToOne(() => Brand, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'brand_id' })
  @Field(() => Brand, { nullable: true })
  brand?: Relation<Brand> | null;

  @Column({ name: 'category_id', type: 'uuid', nullable: true })
  @Field(() => GraphQLUUID, { nullable: true })
  categoryId: string | null;

  @ManyToOne(() => Category, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'category_id' })
  @Field(() => Category, { nullable: true })
  category?: Relation<Category> | null;

  @Column({ type: 'int' })
  @Field(() => Int)
  price: number;

  @Column({ type: 'int', nullable: true })
  @Field(() => Int, { nullable: true })
  discount?: number | null;

  @OneToMany(() => ProductImage, (image) => image.product, {
    cascade: true,
  })
  @Field(() => [ProductImage])
  images: Relation<ProductImage[]>;

  @CreateDateColumn()
  @Field(() => GraphQLISODateTime)
  createdAt: Date;

  @UpdateDateColumn()
  @Field(() => GraphQLISODateTime)
  updatedAt: Date;
}
