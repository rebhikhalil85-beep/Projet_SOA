const User = require('../models/User');

const resolvers = {
  Query: {
    users: async () => {
      try {
        const users = await User.findAll();
        return users;
      } catch (error) {
        console.error('Error in users query:', error);
        throw new Error('Failed to fetch users: ' + error.message);
      }
    },

    user: async (_, { id }) => {
      try {
        const user = await User.findById(id);
        if (!user) {
          throw new Error('User not found');
        }
        return user;
      } catch (error) {
        console.error('Error in user query:', error);
        throw new Error('Failed to fetch user: ' + error.message);
      }
    },
  },

  Mutation: {
    createUser: async (_, { name, email }) => {
      try {
        // Validate input
        if (!name || !email) {
          throw new Error('Name and email are required');
        }

        // Check if email already exists
        const existingUser = await User.findByEmail(email);
        if (existingUser) {
          throw new Error('User with this email already exists');
        }

        const user = await User.create({ name, email });
        return user;
      } catch (error) {
        console.error('Error in createUser mutation:', error);
        throw new Error('Failed to create user: ' + error.message);
      }
    },

    updateUser: async (_, { id, name, email }) => {
      try {
        // Check if user exists
        const existingUser = await User.findById(id);
        if (!existingUser) {
          throw new Error('User not found');
        }

        // If email is being updated, check if it's already taken
        if (email && email !== existingUser.email) {
          const userWithEmail = await User.findByEmail(email);
          if (userWithEmail) {
            throw new Error('Email already taken by another user');
          }
        }

        const updateData = {
          name: name || existingUser.name,
          email: email || existingUser.email
        };

        const user = await User.update(id, updateData);
        return user;
      } catch (error) {
        console.error('Error in updateUser mutation:', error);
        throw new Error('Failed to update user: ' + error.message);
      }
    },

    deleteUser: async (_, { id }) => {
      try {
        const result = await User.delete(id);
        if (!result) {
          throw new Error('User not found');
        }
        return true;
      } catch (error) {
        console.error('Error in deleteUser mutation:', error);
        throw new Error('Failed to delete user: ' + error.message);
      }
    },
  },
};

module.exports = resolvers;