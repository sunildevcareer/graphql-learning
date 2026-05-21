const { Employee, EmployeeOrg, User, EmployeeConfirmation, EmployeeSeparation } = require('../models');
const bcrypt = require('bcryptjs');

const employeeResolvers = {
  Query: {
    employees: async () => {
      return await Employee.findAll({
        include: [EmployeeOrg, User, EmployeeConfirmation, EmployeeSeparation]
      });
    },
    employee: async (_, { id }) => {
      return await Employee.findByPk(id, {
        include: [EmployeeOrg, User, EmployeeConfirmation, EmployeeSeparation]
      });
    },
  },

  Mutation: {
    createEmployee: async (_, { input }) => {
      try {
        return await Employee.create(input);
      } catch (error) {
        throw new Error(`Failed to create employee: ${error.message}`);
      }
    },
    updateEmployee: async (_, { id, input }) => {
      try {
        const employee = await Employee.findByPk(id);
        if (!employee) throw new Error('Employee not found');
        
        await employee.update(input);
        return employee;
      } catch (error) {
        throw new Error(`Failed to update employee: ${error.message}`);
      }
    },
    deleteEmployee: async (_, { id }) => {
      try {
        const employee = await Employee.findByPk(id);
        if (!employee) throw new Error('Employee not found');
        
        await employee.destroy();
        return true;
      } catch (error) {
        throw new Error(`Failed to delete employee: ${error.message}`);
      }
    },
  },

  Employee: {
    employeeOrg: async (parent) => {
      return await EmployeeOrg.findOne({ where: { employeeId: parent.id } });
    },
    user: async (parent) => {
      return await User.findOne({ where: { employeeId: parent.id } });
    },
    confirmations: async (parent) => {
      return await EmployeeConfirmation.findAll({ where: { employeeId: parent.id } });
    },
    separations: async (parent) => {
      return await EmployeeSeparation.findAll({ where: { employeeId: parent.id } });
    },
  },
};

module.exports = employeeResolvers;