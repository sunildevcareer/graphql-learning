const { EmployeeSeparation, Employee } = require('../models');

const employeeSeparationResolvers = {
  Query: {
    employeeSeparations: async () => {
      return await EmployeeSeparation.findAll({ include: [Employee] });
    },
    employeeSeparation: async (_, { id }) => {
      return await EmployeeSeparation.findByPk(id, { include: [Employee] });
    },
  },

  Mutation: {
    createEmployeeSeparation: async (_, { input }) => {
      try {
        return await EmployeeSeparation.create(input);
      } catch (error) {
        throw new Error(`Failed to create employee separation: ${error.message}`);
      }
    },
    updateEmployeeSeparation: async (_, { id, input }) => {
      try {
        const separation = await EmployeeSeparation.findByPk(id);
        if (!separation) throw new Error('Employee separation not found');
        
        await separation.update(input);
        return separation;
      } catch (error) {
        throw new Error(`Failed to update employee separation: ${error.message}`);
      }
    },
    deleteEmployeeSeparation: async (_, { id }) => {
      try {
        const separation = await EmployeeSeparation.findByPk(id);
        if (!separation) throw new Error('Employee separation not found');
        
        await separation.destroy();
        return true;
      } catch (error) {
        throw new Error(`Failed to delete employee separation: ${error.message}`);
      }
    },
  },

  EmployeeSeparation: {
    employee: async (parent) => {
      return await Employee.findByPk(parent.employeeId);
    },
  },
};

module.exports = employeeSeparationResolvers;