import { gql } from "@apollo/client";

export const GET_BRANDS = gql`
  query GetBrands {
    Brands {
      id
      name
    }
  }
`;
