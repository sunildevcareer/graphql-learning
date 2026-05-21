const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const EmployeeOrg = sequelize.define('EmployeeOrg', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  employeeId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  reportingManager: {
    type: DataTypes.INTEGER,
  },
  hr: {
    type: DataTypes.INTEGER,
  },
  functionalHead: {
    type: DataTypes.INTEGER,
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
}, {
  timestamps: true,
  createdAt: 'createdAt',
  updatedAt: false,
});

module.exports = EmployeeOrg;