const employeeResolvers = require('./employeeResolvers');
const userResolvers = require('./userResolvers');
const employeeOrgResolvers = require('./employeeOrgResolvers');
const employeeConfirmationResolvers = require('./employeeConfirmationResolvers');
const employeeSeparationResolvers = require('./employeeSeparationResolvers');

const resolvers = {
  Query: {
    ...employeeResolvers.Query,
    ...userResolvers.Query,
    ...employeeOrgResolvers.Query,
    ...employeeConfirmationResolvers.Query,
    ...employeeSeparationResolvers.Query,
  },
  Mutation: {
    ...employeeResolvers.Mutation,
    ...userResolvers.Mutation,
    ...employeeOrgResolvers.Mutation,
    ...employeeConfirmationResolvers.Mutation,
    ...employeeSeparationResolvers.Mutation,
  },
  Employee: employeeResolvers.Employee,
  User: userResolvers.User,
  EmployeeOrg: employeeOrgResolvers.EmployeeOrg,
  EmployeeConfirmation: employeeConfirmationResolvers.EmployeeConfirmation,
  EmployeeSeparation: employeeSeparationResolvers.EmployeeSeparation,
};

module.exports = resolvers;