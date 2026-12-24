import { Field, Int, ObjectType } from '@nestjs/graphql';
import { GraphQLUUID } from 'graphql-scalars';
import {
  Column,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Product } from "./product.model.js";
import type { Relation } from 'typeorm';

@ObjectType()
@Entity("product_image")
export class ProductImage {
  @PrimaryGeneratedColumn("uuid")
  @Field(() => GraphQLUUID)
  id: string;

  @Column()
  @Field()
  key: string;

  @Column({ type: 'int', default: 0 })
  @Field(() => Int)
  position: number;

  // Вычисляется в ProductResolver через presigned URL, в БД не хранится.
  @Field({ nullable: true })
  url?: string;

  @ManyToOne(() => Product, (product) => product.images, {
    onDelete: "CASCADE",
  })
  product: Relation<Product>;
}
