# GraphQL API cURL Commands

## 1. Create Employee
```bash
curl -X POST http://localhost:4000/graphql \
  -H "Content-Type: application/json" \
  -d '{
    "query": "mutation { createEmployee(input: { employeeCode: \"EMP001\", firstName: \"John Doe\", email: \"john@example.com\", employeeStatus: \"Active\", location: \"New York\", contact: \"1234567890\" }) { id employeeCode firstName email employeeStatus location contact createdAt } }"
  }'
```

## 2. Create User
```bash
curl -X POST http://localhost:4000/graphql \
  -H "Content-Type: application/json" \
  -d '{
    "query": "mutation { createUser(input: { employeeId: 1, userName: \"johndoe\", password: \"password123\" }) { id employeeId userName isActive createdAt } }"
  }'
```

## 3. Login User
```bash
curl -X POST http://localhost:4000/graphql \
  -H "Content-Type: application/json" \
  -d '{
    "query": "mutation { login(userName: \"johndoe\", password: \"password123\") { token user { id userName employee { firstName email } } } }"
  }'
```

## 4. Create Employee Organization
```bash
curl -X POST http://localhost:4000/graphql \
  -H "Content-Type: application/json" \
  -d '{
    "query": "mutation { createEmployeeOrg(input: { employeeId: 1, reportingManager: 2, hr: 3, functionalHead: 4 }) { id employeeId reportingManager hr functionalHead isActive createdAt } }"
  }'
```

## 5. Create Employee Confirmation
```bash
curl -X POST http://localhost:4000/graphql \
  -H "Content-Type: application/json" \
  -d '{
    "query": "mutation { createEmployeeConfirmation(input: { employeeId: 1, confirmationStatus: \"Confirmed\", remark: \"Employee confirmed after probation period\" }) { id employeeId confirmationStatus remark isActive createdAt } }"
  }'
```

## 6. Get All Employees
```bash
curl -X POST http://localhost:4000/graphql \
  -H "Content-Type: application/json" \
  -d '{
    "query": "query { employees { id employeeCode firstName email employeeStatus location contact employeeOrg { reportingManager hr functionalHead } user { userName } confirmations { confirmationStatus remark } } }"
  }'
```

## 7. Get Employee by ID
```bash
curl -X POST http://localhost:4000/graphql \
  -H "Content-Type: application/json" \
  -d '{
    "query": "query { employee(id: \"1\") { id employeeCode firstName email employeeStatus location contact employeeOrg { reportingManager hr functionalHead } user { userName } confirmations { confirmationStatus remark } separations { separationType reason } } }"
  }'
```

## 8. Update Employee
```bash
curl -X POST http://localhost:4000/graphql \
  -H "Content-Type: application/json" \
  -d '{
    "query": "mutation { updateEmployee(id: \"1\", input: { employeeCode: \"EMP001\", firstName: \"John Smith\", email: \"johnsmith@example.com\", employeeStatus: \"Active\", location: \"California\", contact: \"9876543210\" }) { id employeeCode firstName email location contact } }"
  }'
```

## 9. Create Employee Separation
```bash
curl -X POST http://localhost:4000/graphql \
  -H "Content-Type: application/json" \
  -d '{
    "query": "mutation { createEmployeeSeparation(input: { employeeId: 1, separationType: \"Resignation\", reason: \"Better opportunity\", approvedBy: 2 }) { id employeeId separationType reason approvedBy isActive createdAt } }"
  }'
```

## 10. Get All Users
```bash
curl -X POST http://localhost:4000/graphql \
  -H "Content-Type: application/json" \
  -d '{
    "query": "query { users { id employeeId userName isActive createdAt employee { firstName email employeeStatus } } }"
  }'
```

## 11. Delete Employee
```bash
curl -X POST http://localhost:4000/graphql \
  -H "Content-Type: application/json" \
  -d '{
    "query": "mutation { deleteEmployee(id: \"1\") }"
  }'
```

## 12. Create Multiple Employees (for testing relationships)
```bash
curl -X POST http://localhost:4000/graphql \
  -H "Content-Type: application/json" \
  -d '{
    "query": "mutation { emp1: createEmployee(input: { employeeCode: \"EMP002\", firstName: \"Jane Smith\", email: \"jane@example.com\", employeeStatus: \"Active\", location: \"Boston\", contact: \"2345678901\" }) { id employeeCode firstName } emp2: createEmployee(input: { employeeCode: \"EMP003\", firstName: \"Mike Johnson\", email: \"mike@example.com\", employeeStatus: \"Active\", location: \"Chicago\", contact: \"3456789012\" }) { id employeeCode firstName } }"
  }'
```