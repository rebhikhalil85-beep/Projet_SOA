const express = require('express');
const { ApolloServer } = require('@apollo/server');
const { expressMiddleware } = require('@apollo/server/express4');
const { mergeTypeDefs, mergeResolvers } = require('@graphql-tools/merge');
const cors = require('cors');
require('dotenv').config();

const userResolvers = require('./resolvers/userResolvers');
const productResolvers = require('./resolvers/productResolvers');
const userSchema = require('./schema/userSchema');
const productSchema = require('./schema/productSchema');

async function startServer() {
  const app = express();
  
  // Middleware
  app.use(express.json());
  app.use(cors());

  // Merge schemas and resolvers
  const typeDefs = mergeTypeDefs([userSchema, productSchema]);
  const resolvers = mergeResolvers([userResolvers, productResolvers]);

  // Create Apollo Server
  const server = new ApolloServer({
    typeDefs,
    resolvers,
    introspection: true,
  });

  await server.start();

  // Apply Apollo GraphQL middleware
  app.use('/graphql', expressMiddleware(server, {
    context: async ({ req }) => ({ req })
  }));

  // Health check endpoint
  app.get('/health', (req, res) => {
    res.json({ 
      status: 'OK', 
      timestamp: new Date().toISOString(),
      services: {
        user: process.env.USER_SERVICE_URL,
        product: process.env.PRODUCT_SERVICE_URL
      }
    });
  });

  const PORT = process.env.PORT ? Number(process.env.PORT) : 4003;
  
  app.listen(PORT, () => {
    console.log(`🚀 API Gateway running on http://localhost:${PORT}/graphql`);
    console.log(`📊 Health check: http://localhost:${PORT}/health`);
  });
}

startServer().catch(error => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
