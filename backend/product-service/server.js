const express = require('express');
const { ApolloServer } = require('@apollo/server');
const { expressMiddleware } = require('@apollo/server/express4');
const cors = require('cors');
require('dotenv').config();

const db = require('./config/database');
const typeDefs = require('./schema/typeDefs');
const resolvers = require('./resolvers');

async function startServer() {
  // Test database connection
  try {
    await db.connect();
    console.log('✅ Connected to MongoDB database');
  } catch (error) {
    console.error('❌ MongoDB connection failed:', error.message);
    process.exit(1);
  }

  const app = express();
  
  // Middleware
  app.use(express.json());
  app.use(cors());

  // Create Apollo Server
  const server = new ApolloServer({
    typeDefs,
    resolvers,
    introspection: true,
  });

  await server.start();

  // Apply Apollo GraphQL middleware
  app.use('/graphql', expressMiddleware(server));

  // Health check endpoint
  app.get('/health', (req, res) => {
    res.json({ 
      status: 'OK', 
      service: 'Product Service',
      timestamp: new Date().toISOString(),
      database: 'MongoDB'
    });
  });

  const PORT = process.env.PORT || 4002;
  
  app.listen(PORT, () => {
    console.log(`📦 Product Service running on http://localhost:${PORT}/graphql`);
    console.log(`📊 Health check: http://localhost:${PORT}/health`);
  });
}

startServer().catch(error => {
  console.error('Failed to start Product Service:', error);
  process.exit(1);
});