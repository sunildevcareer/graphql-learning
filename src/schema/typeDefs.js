const { gql } = require('apollo-server-express');

const typeDefs = gql`
  type Employee {
    id: ID!
    employeeCode: String!
    firstName: String!
    email: String!
    employeeStatus: String!
    isActive: Boolean!
    location: String
    contact: String
    createdAt: String!
    createdBy: Int
    employeeOrg: EmployeeOrg
    user: User
    confirmations: [EmployeeConfirmation]
    separations: [EmployeeSeparation]
  }

  type EmployeeOrg {
    id: ID!
    employeeId: Int!
    reportingManager: Int
    hr: Int
    functionalHead: Int
    isActive: Boolean!
    createdAt: String!
    employee: Employee
  }

  type User {
    id: ID!
    employeeId: Int!
    userName: String!
    isActive: Boolean!
    createdAt: String!
    createdBy: Int
    employee: Employee
  }

  type EmployeeConfirmation {
    id: ID!
    employeeId: Int!
    confirmationStatus: String!
    remark: String
    isActive: Boolean!
    createdAt: String!
    createdBy: Int
    employee: Employee
  }

  type EmployeeSeparation {
    id: ID!
    employeeId: Int!
    separationStageId: Int
    separationType: String!
    reason: String
    approvedBy: Int
    createdBy: Int
    isActive: Boolean!
    createdAt: String!
    employee: Employee
  }

  type AuthPayload {
    token: String!
    user: User!
  }

  input EmployeeInput {
    employeeCode: String!
    firstName: String!
    email: String!
    employeeStatus: String!
    location: String
    contact: String
    createdBy: Int
  }

  input EmployeeOrgInput {
    employeeId: Int!
    reportingManager: Int
    hr: Int
    functionalHead: Int
  }

  input UserInput {
    employeeId: Int!
    userName: String!
    password: String!
    createdBy: Int
  }

  input EmployeeConfirmationInput {
    employeeId: Int!
    confirmationStatus: String!
    remark: String
    createdBy: Int
  }

  input EmployeeSeparationInput {
    employeeId: Int!
    separationStageId: Int
    separationType: String!
    reason: String
    approvedBy: Int
    createdBy: Int
  }

  type Query {
    employees: [Employee]
    employee(id: ID!): Employee
    employeeOrgs: [EmployeeOrg]
    employeeOrg(id: ID!): EmployeeOrg
    users: [User]
    user(id: ID!): User
    employeeConfirmations: [EmployeeConfirmation]
    employeeConfirmation(id: ID!): EmployeeConfirmation
    employeeSeparations: [EmployeeSeparation]
    employeeSeparation(id: ID!): EmployeeSeparation
    confirmedEmployeeIds: String
  }

  type Mutation {
    login(userName: String!, password: String!): AuthPayload
    
    createEmployee(input: EmployeeInput!): Employee
    updateEmployee(id: ID!, input: EmployeeInput!): Employee
    deleteEmployee(id: ID!): Boolean

    createEmployeeOrg(input: EmployeeOrgInput!): EmployeeOrg
    updateEmployeeOrg(id: ID!, input: EmployeeOrgInput!): EmployeeOrg
    deleteEmployeeOrg(id: ID!): Boolean

    createUser(input: UserInput!): User
    updateUser(id: ID!, input: UserInput!): User
    deleteUser(id: ID!): Boolean

    createEmployeeConfirmation(input: EmployeeConfirmationInput!): EmployeeConfirmation
    updateEmployeeConfirmation(id: ID!, input: EmployeeConfirmationInput!): EmployeeConfirmation
    deleteEmployeeConfirmation(id: ID!): Boolean

    createEmployeeSeparation(input: EmployeeSeparationInput!): EmployeeSeparation
    updateEmployeeSeparation(id: ID!, input: EmployeeSeparationInput!): EmployeeSeparation
    deleteEmployeeSeparation(id: ID!): Boolean
  }
`;

module.exports = typeDefs;