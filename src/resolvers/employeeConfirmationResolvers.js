const { EmployeeConfirmation, Employee } = require('../models');

const employeeConfirmationResolvers = {
  Query: {
    employeeConfirmations: async () => {
      return await EmployeeConfirmation.findAll({ include: [Employee] });
    },
    employeeConfirmation: async (_, { id }) => {
      return await EmployeeConfirmation.findByPk(id, { include: [Employee] });
    },
    confirmedEmployeeIds: async () => {
      const confirmations = await EmployeeConfirmation.findAll({
        where: { confirmationStatus: 'Confirmed' },
        attributes: ['employeeId', 'confirmationStatus']
      });
      return confirmations.map(conf => {conf.employeeId, conf.employeeConfirmation});
    },
  },

  Mutation: {
    createEmployeeConfirmation: async (_, { input }) => {
      try {
        return await EmployeeConfirmation.create(input);
      } catch (error) {
        throw new Error(`Failed to create employee confirmation: ${error.message}`);
      }
    },
    updateEmployeeConfirmation: async (_, { id, input }) => {
      try {
        const confirmation = await EmployeeConfirmation.findByPk(id);
        if (!confirmation) throw new Error('Employee confirmation not found');
        
        await confirmation.update(input);
        return confirmation;
      } catch (error) {
        throw new Error(`Failed to update employee confirmation: ${error.message}`);
      }
    },
    deleteEmployeeConfirmation: async (_, { id }) => {
      try {
        const confirmation = await EmployeeConfirmation.findByPk(id);
        if (!confirmation) throw new Error('Employee confirmation not found');
        
        await confirmation.destroy();
        return true;
      } catch (error) {
        throw new Error(`Failed to delete employee confirmation: ${error.message}`);
      }
    },
  },

  EmployeeConfirmation: {
    employee: async (parent) => {
      return await Employee.findByPk(parent.employeeId);
    },
  },
};

module.exports = employeeConfirmationResolvers;