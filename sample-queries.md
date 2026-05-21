# GraphQL Sample Queries and Mutations

## FETCH QUERIES

### 1. Get All Employees with Full Details
```graphql
query {
  employees {
    id
    employeeCode
    firstName
    email
    employeeStatus
    location
    contact
    createdAt
    employeeOrg {
      reportingManager
      hr
      functionalHead
    }
    user {
      userName
      isActive
    }
    confirmations {
      confirmationStatus
      remark
      createdAt
    }
    separations {
      separationType
      reason
      approvedBy
    }
  }
}
```

### 2. Get Single Employee by ID
```graphql
query {
  employee(id: "1") {
    id
    employeeCode
    firstName
    email
    employeeStatus
    location
    contact
    employeeOrg {
      reportingManager
      hr
      functionalHead
    }
    user {
      userName
    }
  }
}
```

### 3. Get All Users with Employee Info
```graphql
query {
  users {
    id
    userName
    isActive
    createdAt
    employee {
      employeeCode
      firstName
      email
      employeeStatus
      location
    }
  }
}
```

### 4. Get Employee Organizations
```graphql
query {
  employeeOrgs {
    id
    employeeId
    reportingManager
    hr
    functionalHead
    isActive
    employee {
      firstName
      email
      employeeCode
    }
  }
}
```

### 5. Get Employee Confirmations
```graphql
query {
  employeeConfirmations {
    id
    employeeId
    confirmationStatus
    remark
    createdAt
    employee {
      firstName
      employeeCode
    }
  }
}
```

### 6. Get Employee Separations
```graphql
query {
  employeeSeparations {
    id
    employeeId
    separationType
    reason
    approvedBy
    createdAt
    employee {
      firstName
      employeeCode
      email
    }
  }
}
```

## UPDATE MUTATIONS

### 1. Update Employee Details
```graphql
mutation {
  updateEmployee(id: "1", input: {
    employeeCode: "EMP001"
    firstName: "John Updated"
    email: "john.updated@example.com"
    employeeStatus: "Active"
    location: "San Francisco"
    contact: "9999999999"
  }) {
    id
    employeeCode
    firstName
    email
    location
    contact
  }
}
```

### 2. Update User Information
```graphql
mutation {
  updateUser(id: "1", input: {
    employeeId: 1
    userName: "john.updated"
    password: "newpassword123"
  }) {
    id
    userName
    employee {
      firstName
      email
    }
  }
}
```

### 3. Update Employee Organization
```graphql
mutation {
  updateEmployeeOrg(id: "1", input: {
    employeeId: 1
    reportingManager: 5
    hr: 6
    functionalHead: 7
  }) {
    id
    employeeId
    reportingManager
    hr
    functionalHead
    employee {
      firstName
    }
  }
}
```

### 4. Update Employee Confirmation
```graphql
mutation {
  updateEmployeeConfirmation(id: "1", input: {
    employeeId: 1
    confirmationStatus: "Confirmed"
    remark: "Successfully completed probation period with excellent performance"
  }) {
    id
    confirmationStatus
    remark
    employee {
      firstName
      employeeCode
    }
  }
}
```

### 5. Update Employee Separation
```graphql
mutation {
  updateEmployeeSeparation(id: "1", input: {
    employeeId: 1
    separationType: "Termination"
    reason: "Performance issues"
    approvedBy: 3
  }) {
    id
    separationType
    reason
    approvedBy
    employee {
      firstName
      employeeCode
    }
  }
}
```

## CREATE MUTATIONS

### 1. Create New Employee
```graphql
mutation {
  createEmployee(input: {
    employeeCode: "EMP005"
    firstName: "Alice Johnson"
    email: "alice@example.com"
    employeeStatus: "Active"
    location: "Seattle"
    contact: "5555555555"
  }) {
    id
    employeeCode
    firstName
    email
    employeeStatus
    location
    contact
    createdAt
  }
}
```

### 2. Create User for Employee
```graphql
mutation {
  createUser(input: {
    employeeId: 2
    userName: "alice.johnson"
    password: "password123"
  }) {
    id
    userName
    employee {
      firstName
      email
    }
  }
}
```

### 3. Create Employee Organization Structure
```graphql
mutation {
  createEmployeeOrg(input: {
    employeeId: 2
    reportingManager: 1
    hr: 3
    functionalHead: 4
  }) {
    id
    employeeId
    reportingManager
    hr
    functionalHead
  }
}
```

## DELETE MUTATIONS

### 1. Delete Employee
```graphql
mutation {
  deleteEmployee(id: "2")
}
```

### 2. Delete User
```graphql
mutation {
  deleteUser(id: "2")
}
```

### 3. Delete Employee Organization
```graphql
mutation {
  deleteEmployeeOrg(id: "2")
}
```

## AUTHENTICATION

### Login
```graphql
mutation {
  login(userName: "johndoe", password: "password123") {
    token
    user {
      id
      userName
      employee {
        firstName
        email
        employeeCode
      }
    }
  }
}
```

## COMPLEX QUERIES

### 1. Get Employee with All Related Data
```graphql
query {
  employee(id: "1") {
    id
    employeeCode
    firstName
    email
    employeeStatus
    location
    contact
    createdAt
    employeeOrg {
      id
      reportingManager
      hr
      functionalHead
      isActive
      createdAt
    }
    user {
      id
      userName
      isActive
      createdAt
    }
    confirmations {
      id
      confirmationStatus
      remark
      isActive
      createdAt
    }
    separations {
      id
      separationType
      reason
      approvedBy
      isActive
      createdAt
    }
  }
}
```

### 2. Multiple Operations in One Query
```graphql
query {
  allEmployees: employees {
    id
    firstName
    email
  }
  allUsers: users {
    id
    userName
    employee {
      firstName
    }
  }
  allConfirmations: employeeConfirmations {
    confirmationStatus
    employee {
      firstName
    }
  }
}
```