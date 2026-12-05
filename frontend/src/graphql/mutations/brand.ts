import { gql } from "@apollo/client";

export const CREATE_BRAND = gql`
  mutation createBrand($input: CreateBrandInput!) {
    createBrand(input: $input) {
      id
      name
      slug
      logo
      website
      isActive
    }
  }
`;