const { GraphQLClient } = require('graphql-request');

const productServiceClient = new GraphQLClient(process.env.PRODUCT_SERVICE_URL);

const productResolvers = {
  Query: {
    products: async () => {
      try {
        const query = `
          query GetProducts {
            products {
              id
              name
              price
              description
              createdAt
              updatedAt
            }
          }
        `;
        const data = await productServiceClient.request(query);
        return data.products;
      } catch (error) {
        console.error('Error fetching products from product service:', error);
        throw new Error('Failed to fetch products');
      }
    },

    product: async (_, { id }) => {
      try {
        const query = `
          query GetProduct($id: ID!) {
            product(id: $id) {
              id
              name
              price
              description
              createdAt
              updatedAt
            }
          }
        `;
        const data = await productServiceClient.request(query, { id });
        return data.product;
      } catch (error) {
        console.error('Error fetching product from product service:', error);
        throw new Error('Failed to fetch product');
      }
    },
  },

  Mutation: {
    createProduct: async (_, { input }) => {
      try {
        const mutation = `
          mutation CreateProduct($name: String!, $price: Float!, $description: String) {
            createProduct(name: $name, price: $price, description: $description) {
              id
              name
              price
              description
              createdAt
              updatedAt
            }
          }
        `;
        const data = await productServiceClient.request(mutation, input);
        return data.createProduct;
      } catch (error) {
        console.error('Error creating product in product service:', error);
        throw new Error('Failed to create product');
      }
    },

    updateProduct: async (_, { id, input }) => {
      try {
        const mutation = `
          mutation UpdateProduct($id: ID!, $name: String, $price: Float, $description: String) {
            updateProduct(id: $id, name: $name, price: $price, description: $description) {
              id
              name
              price
              description
              createdAt
              updatedAt
            }
          }
        `;
        const data = await productServiceClient.request(mutation, { id, ...input });
        return data.updateProduct;
      } catch (error) {
        console.error('Error updating product in product service:', error);
        throw new Error('Failed to update product');
      }
    },

    deleteProduct: async (_, { id }) => {
      try {
        const mutation = `
          mutation DeleteProduct($id: ID!) {
            deleteProduct(id: $id)
          }
        `;
        const data = await productServiceClient.request(mutation, { id });
        return data.deleteProduct;
      } catch (error) {
        console.error('Error deleting product in product service:', error);
        throw new Error('Failed to delete product');
      }
    },
  },
};

module.exports = productResolvers;