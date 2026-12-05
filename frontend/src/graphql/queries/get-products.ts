import { gql } from "@apollo/client";

export const GET_PRODUCTS = gql`
  query GetProducts {
    products {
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
