import { gql } from 'graphql-request'

export const CREATE_PRODUCT = gql`
  mutation CreateProduct($name: String!, $price: Float!, $description: String) {
    createProduct(name: $name, price: $price, description: $description) {
      id
      name
      price
      description
      createdAt
    }
  }
`

export const UPDATE_PRODUCT = gql`
  mutation UpdateProduct($id: ID!, $name: String!, $price: Float!, $description: String) {
    updateProduct(id: $id, name: $name, price: $price, description: $description) {
      id
      name
      price
      description
      createdAt
    }
  }
`

export const DELETE_PRODUCT = gql`
  mutation DeleteProduct($id: ID!) {
    deleteProduct(id: $id)
  }
`