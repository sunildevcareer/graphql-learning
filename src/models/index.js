const Employee = require('./Employee');
const EmployeeOrg = require('./EmployeeOrg');
const User = require('./User');
const EmployeeConfirmation = require('./EmployeeConfirmation');
const EmployeeSeparation = require('./EmployeeSeparation');

// Define associations
Employee.hasOne(EmployeeOrg, { foreignKey: 'employeeId' });
EmployeeOrg.belongsTo(Employee, { foreignKey: 'employeeId' });

Employee.hasOne(User, { foreignKey: 'employeeId' });
User.belongsTo(Employee, { foreignKey: 'employeeId' });

Employee.hasMany(EmployeeConfirmation, { foreignKey: 'employeeId' });
EmployeeConfirmation.belongsTo(Employee, { foreignKey: 'employeeId' });

Employee.hasMany(EmployeeSeparation, { foreignKey: 'employeeId' });
EmployeeSeparation.belongsTo(Employee, { foreignKey: 'employeeId' });

module.exports = {
  Employee,
  EmployeeOrg,
  User,
  EmployeeConfirmation,
  EmployeeSeparation,
};