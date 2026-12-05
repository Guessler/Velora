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
