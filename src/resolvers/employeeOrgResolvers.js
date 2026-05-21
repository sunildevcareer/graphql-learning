const { EmployeeOrg, Employee } = require('../models');

const employeeOrgResolvers = {
  Query: {
    employeeOrgs: async () => {
      return await EmployeeOrg.findAll({ include: [Employee] });
    },
    employeeOrg: async (_, { id }) => {
      return await EmployeeOrg.findByPk(id, { include: [Employee] });
    },
  },

  Mutation: {
    createEmployeeOrg: async (_, { input }) => {
      try {
        return await EmployeeOrg.create(input);
      } catch (error) {
        throw new Error(`Failed to create employee org: ${error.message}`);
      }
    },
    updateEmployeeOrg: async (_, { id, input }) => {
      try {
        const employeeOrg = await EmployeeOrg.findByPk(id);
        if (!employeeOrg) throw new Error('Employee org not found');
        
        await employeeOrg.update(input);
        return employeeOrg;
      } catch (error) {
        throw new Error(`Failed to update employee org: ${error.message}`);
      }
    },
    deleteEmployeeOrg: async (_, { id }) => {
      try {
        const employeeOrg = await EmployeeOrg.findByPk(id);
        if (!employeeOrg) throw new Error('Employee org not found');
        
        await employeeOrg.destroy();
        return true;
      } catch (error) {
        throw new Error(`Failed to delete employee org: ${error.message}`);
      }
    },
  },

  EmployeeOrg: {
    employee: async (parent) => {
      return await Employee.findByPk(parent.employeeId);
    },
  },
};

module.exports = employeeOrgResolvers;