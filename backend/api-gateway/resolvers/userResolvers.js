const { GraphQLClient } = require('graphql-request');

const userServiceClient = new GraphQLClient(process.env.USER_SERVICE_URL);

const userResolvers = {
  Query: {
    users: async () => {
      try {
        const query = `
          query GetUsers {
            users {
              id
              name
              email
              createdAt
              updatedAt
            }
          }
        `;
        const data = await userServiceClient.request(query);
        return data.users;
      } catch (error) {
        console.error('Error fetching users from user service:', error);
        throw new Error('Failed to fetch users');
      }
    },

    user: async (_, { id }) => {
      try {
        const query = `
          query GetUser($id: ID!) {
            user(id: $id) {
              id
              name
              email
              createdAt
              updatedAt
            }
          }
        `;
        const data = await userServiceClient.request(query, { id });
        return data.user;
      } catch (error) {
        console.error('Error fetching user from user service:', error);
        throw new Error('Failed to fetch user');
      }
    },
  },

  Mutation: {
    createUser: async (_, { input }) => {
      try {
        const mutation = `
          mutation CreateUser($name: String!, $email: String!) {
            createUser(name: $name, email: $email) {
              id
              name
              email
              createdAt
              updatedAt
            }
          }
        `;
        const data = await userServiceClient.request(mutation, input);
        return data.createUser;
      } catch (error) {
        console.error('Error creating user in user service:', error);
        throw new Error('Failed to create user');
      }
    },

    updateUser: async (_, { id, input }) => {
      try {
        const mutation = `
          mutation UpdateUser($id: ID!, $name: String, $email: String) {
            updateUser(id: $id, name: $name, email: $email) {
              id
              name
              email
              createdAt
              updatedAt
            }
          }
        `;
        const data = await userServiceClient.request(mutation, { id, ...input });
        return data.updateUser;
      } catch (error) {
        console.error('Error updating user in user service:', error);
        throw new Error('Failed to update user');
      }
    },

    deleteUser: async (_, { id }) => {
      try {
        const mutation = `
          mutation DeleteUser($id: ID!) {
            deleteUser(id: $id)
          }
        `;
        const data = await userServiceClient.request(mutation, { id });
        return data.deleteUser;
      } catch (error) {
        console.error('Error deleting user in user service:', error);
        throw new Error('Failed to delete user');
      }
    },
  },
};

module.exports = userResolvers;