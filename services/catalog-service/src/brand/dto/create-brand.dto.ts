import { Field, Int, InputType } from '@nestjs/graphql';

@InputType()
export class CreateBrandInput {
  @Field(() => String)
  name: string;

  @Field(() => String)
  slug: string;

  @Field(() => String)
  logo: string;

  @Field(() => String)
  website: string;

  @Field(() => Boolean)
  isActive: boolean;
}
