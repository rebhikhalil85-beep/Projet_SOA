import { gql } from 'graphql-request'

export const GET_PRODUCTS = gql`
  query GetProducts {
    products {
      id
      name
      price
      description
      createdAt
    }
  }
`

export const GET_PRODUCT = gql`
  query GetProduct($id: ID!) {
    product(id: $id) {
      id
      name
      price
      description
      createdAt
    }
  }
`