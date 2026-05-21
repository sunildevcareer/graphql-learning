const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const EmployeeConfirmation = sequelize.define('EmployeeConfirmation', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  employeeId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  confirmationStatus: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  remark: {
    type: DataTypes.TEXT,
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
  createdBy: {
    type: DataTypes.INTEGER,
  },
}, {
  timestamps: true,
  createdAt: 'createdAt',
  updatedAt: false,
});

module.exports = EmployeeConfirmation;