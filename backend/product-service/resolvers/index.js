const Product = require('../models/Product');

const resolvers = {
  Query: {
    products: async () => {
      try {
        const products = await Product.findAll();
        return products;
      } catch (error) {
        console.error('Error in products query:', error);
        throw new Error('Failed to fetch products: ' + error.message);
      }
    },

    product: async (_, { id }) => {
      try {
        const product = await Product.findById(id);
        if (!product) {
          throw new Error('Product not found');
        }
        return product;
      } catch (error) {
        console.error('Error in product query:', error);
        throw new Error('Failed to fetch product: ' + error.message);
      }
    },
  },

  Mutation: {
    createProduct: async (_, { name, price, description }) => {
      try {
        // Validate input
        if (!name || price === undefined) {
          throw new Error('Name and price are required');
        }

        if (price < 0) {
          throw new Error('Price cannot be negative');
        }

        const product = await Product.create({ 
          name, 
          price: parseFloat(price), 
          description 
        });
        return product;
      } catch (error) {
        console.error('Error in createProduct mutation:', error);
        throw new Error('Failed to create product: ' + error.message);
      }
    },

    updateProduct: async (_, { id, name, price, description }) => {
      try {
        // Check if product exists
        const existingProduct = await Product.findById(id);
        if (!existingProduct) {
          throw new Error('Product not found');
        }

        // Validate price if provided
        if (price !== undefined && price < 0) {
          throw new Error('Price cannot be negative');
        }

        const updateData = {};
        if (name !== undefined) updateData.name = name;
        if (price !== undefined) updateData.price = price;
        if (description !== undefined) updateData.description = description;

        const product = await Product.update(id, updateData);
        return product;
      } catch (error) {
        console.error('Error in updateProduct mutation:', error);
        throw new Error('Failed to update product: ' + error.message);
      }
    },

    deleteProduct: async (_, { id }) => {
      try {
        const result = await Product.delete(id);
        if (!result) {
          throw new Error('Product not found');
        }
        return true;
      } catch (error) {
        console.error('Error in deleteProduct mutation:', error);
        throw new Error('Failed to delete product: ' + error.message);
      }
    },
  },
};

module.exports = resolvers;