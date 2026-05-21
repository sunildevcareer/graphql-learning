const { User, Employee } = require('../models');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const userResolvers = {
  Query: {
    users: async () => {
      return await User.findAll({ include: [Employee] });
    },
    user: async (_, { id }) => {
      return await User.findByPk(id, { include: [Employee] });
    },
  },

  Mutation: {
    login: async (_, { userName, password }) => {
      try {
        const user = await User.findOne({ where: { userName }, include: [Employee] });
        if (!user) throw new Error('User not found');
        
        const isValid = await bcrypt.compare(password, user.password);
        if (!isValid) throw new Error('Invalid password');
        
        const token = jwt.sign(
          { userId: user.id, employeeId: user.employeeId },
          process.env.JWT_SECRET,
          { expiresIn: '24h' }
        );
        
        return { token, user };
      } catch (error) {
        throw new Error(`Login failed: ${error.message}`);
      }
    },
    createUser: async (_, { input }) => {
      try {
        const hashedPassword = await bcrypt.hash(input.password, 10);
        return await User.create({
          ...input,
          password: hashedPassword,
        });
      } catch (error) {
        throw new Error(`Failed to create user: ${error.message}`);
      }
    },
    updateUser: async (_, { id, input }) => {
      try {
        const user = await User.findByPk(id);
        if (!user) throw new Error('User not found');
        
        if (input.password) {
          input.password = await bcrypt.hash(input.password, 10);
        }
        
        await user.update(input);
        return user;
      } catch (error) {
        throw new Error(`Failed to update user: ${error.message}`);
      }
    },
    deleteUser: async (_, { id }) => {
      try {
        const user = await User.findByPk(id);
        if (!user) throw new Error('User not found');
        
        await user.destroy();
        return true;
      } catch (error) {
        throw new Error(`Failed to delete user: ${error.message}`);
      }
    },
  },

  User: {
    employee: async (parent) => {
      return await Employee.findByPk(parent.employeeId);
    },
  },
};

module.exports = userResolvers;