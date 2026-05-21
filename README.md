# Employee Management GraphQL API

A Node.js GraphQL API for employee management with CRUD operations.

## Features

- Employee management with organizational structure
- User authentication and management
- Employee confirmation tracking
- Employee separation management
- JWT authentication
- Input validation
- Error handling

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables in `.env`:
```
PORT=4000
DB_HOST=localhost
DB_PORT=3306
DB_NAME=employee_db
DB_USER=root
DB_PASSWORD=password
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

3. Start the server:
```bash
npm run dev
```

4. Access GraphQL Playground at: `http://localhost:4000/graphql`

## API Endpoints

### GraphQL Endpoint
- **URL**: `/graphql`
- **Method**: POST
- **Content-Type**: `application/json`

## Sample Queries

### Create Employee
```graphql
mutation {
  createEmployee(input: {
    employeeCode: "EMP001"
    firstName: "John Doe"
    email: "john@example.com"
    employeeStatus: "Active"
    location: "New York"
    contact: "1234567890"
  }) {
    id
    employeeCode
    firstName
    email
  }
}
```

### Get All Employees
```graphql
query {
  employees {
    id
    employeeCode
    firstName
    email
    employeeOrg {
      reportingManager
    }
    user {
      userName
    }
  }
}
```

## Project Structure

```
src/
├── config/
│   └── database.js
├── models/
│   ├── Employee.js
│   ├── EmployeeOrg.js
│   ├── User.js
│   ├── EmployeeConfirmation.js
│   ├── EmployeeSeparation.js
│   └── index.js
├── resolvers/
│   ├── employeeResolvers.js
│   ├── userResolvers.js
│   ├── employeeOrgResolvers.js
│   ├── employeeConfirmationResolvers.js
│   ├── employeeSeparationResolvers.js
│   └── index.js
├── schema/
│   └── typeDefs.js
├── middleware/
│   ├── auth.js
│   └── validation.js
└── server.js
```