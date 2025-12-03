const { gql } = require('graphql-tag');

const productSchema = gql`
  type Product {
    id: ID!
    name: String!
    price: Float!
    description: String
    createdAt: String!
    updatedAt: String!
  }

  input ProductInput {
    name: String!
    price: Float!
    description: String
  }

  input UpdateProductInput {
    name: String
    price: Float
    description: String
  }

  type Query {
    products: [Product!]!
    product(id: ID!): Product
  }

  type Mutation {
    createProduct(input: ProductInput!): Product!
    updateProduct(id: ID!, input: UpdateProductInput!): Product!
    deleteProduct(id: ID!): Boolean!
  }
`;

module.exports = productSchema;