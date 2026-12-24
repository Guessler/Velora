import { gql } from "@apollo/client";

export const CREATE_PRODUCT = gql`
  mutation CreateProduct($input: CreateProductInput!) {
    createProduct(input: $input) {
      id
      title
      titleEn
      description
      count
      grade
      sellerId
      brandId
      categoryId
      brand {
        id
        name
      }
      category {
        id
        name
      }
      price
      discount
      createdAt
      updatedAt
      images {
        id
        key
        url
      }
    }
  }
`;
