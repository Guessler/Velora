import { gql } from "@apollo/client";

export const GET_PRODUCT = gql`
  query GetProduct($id: String!) {
    product(id: $id) {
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