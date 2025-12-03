const { ApolloServer } = require('@apollo/server');

function createApolloServer(typeDefs, resolvers) {
  return new ApolloServer({
    typeDefs,
    resolvers,
    introspection: process.env.NODE_ENV !== 'production',
    formatError: (error) => {
      console.error('GraphQL Error:', error);
      return {
        message: error.message,
        code: error.extensions?.code || 'INTERNAL_ERROR',
        path: error.path
      };
    },
  });
}

module.exports = { createApolloServer };