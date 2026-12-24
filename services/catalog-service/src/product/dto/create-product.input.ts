import { InputType, Field, Int } from '@nestjs/graphql';
import { GraphQLUUID } from 'graphql-scalars';

@InputType()
export class CreateProductInput {
  @Field()
  title: string;

  @Field()
  description: string;

  @Field(() => Int)
  count: number;

  @Field(() => Int)
  price: number;

  @Field(() => [String])
  imageKeys: string[];

  @Field(() => Int, { nullable: true })
  discount?: number | null;

  @Field(() => GraphQLUUID)
  brandId: string;

  @Field(() => GraphQLUUID)
  categoryId: string;
}
