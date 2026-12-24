import { gql } from "@apollo/client";

export const GET_PRODUCTS = gql`
  query GetProducts($limit: Int!, $offset: Int!) {
    products(limit: $limit, offset: $offset) {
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
        position
        url
      }
    }
  }
`;
