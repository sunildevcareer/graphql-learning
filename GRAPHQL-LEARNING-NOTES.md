# GraphQL Learning Notes 📚

## 🎯 What is GraphQL?
GraphQL is a **query language** for APIs that lets you ask for exactly what data you need.

**Key Difference from REST:**
- REST: Multiple endpoints (`/users`, `/posts`, `/comments`)
- GraphQL: Single endpoint (`/graphql`) with flexible queries

## 🏗️ GraphQL Architecture (3 Main Parts)

### 1. **Schema** (`typeDefs.js`)
- **What it is**: The "menu" of what data you can request
- **Contains**: Types, Queries, Mutations, Inputs
```graphql
type Employee {
  id: ID!
  firstName: String!
  email: String!
}

type Query {
  employees: [Employee]
  employee(id: ID!): Employee
}
```

### 2. **Resolvers** 
- **What it is**: Functions that fetch the actual data
- **Location**: `src/resolvers/` folder
```javascript
Query: {
  employees: async () => {
    return await Employee.findAll();
  }
}
```

### 3. **Server** (`server.js`)
- **What it is**: Connects schema + resolvers + database
- **Uses**: Apollo Server + Express

## 📝 GraphQL Operations

### **Query** (Read Data)
```graphql
query {
  employees {
    id
    firstName
    email
  }
}
```

### **Mutation** (Write Data)
```graphql
mutation {
  createEmployee(input: {
    firstName: "John"
    email: "john@example.com"
  }) {
    id
    firstName
  }
}
```

## 🗂️ Project Structure
```
src/
├── models/          # Database tables (Sequelize)
├── schema/          # GraphQL types & operations
├── resolvers/       # Functions that get data
├── middleware/      # Auth & validation
├── config/          # Database connection
└── server.js        # Main server file
```

## 🔧 How to Add New Feature

**Example: Get confirmed employee IDs**

### Step 1: Add to Schema
```graphql
type Query {
  confirmedEmployeeIds: [Int]  # Add this line
}
```

### Step 2: Add Resolver
```javascript
Query: {
  confirmedEmployeeIds: async () => {
    const confirmations = await EmployeeConfirmation.findAll({
      where: { confirmationStatus: 'Confirmed' }
    });
    return confirmations.map(conf => conf.employeeId);
  }
}
```

### Step 3: Test
```graphql
query {
  confirmedEmployeeIds
}
```

## 🎪 GraphQL Superpowers

### **1. Get Related Data in One Query**
```graphql
query {
  employee(id: "1") {
    firstName
    email
    user {
      userName
    }
    confirmations {
      status
    }
  }
}
```

### **2. Ask for Only What You Need**
```graphql
query {
  employees {
    firstName  # Only get firstName, not all fields
  }
}
```

### **3. Multiple Operations in One Request**
```graphql
query {
  allEmployees: employees { firstName }
  allUsers: users { userName }
}
```

## 🔐 Authentication Flow

1. **Login** → Get JWT token
2. **Add token** to headers: `Authorization: Bearer <token>`
3. **Server validates** token in middleware
4. **Access protected** operations

## 🗄️ Database Relationships

```javascript
// In models/index.js
Employee.hasOne(User);           // 1-to-1
Employee.hasMany(Confirmations); // 1-to-many
```

## 🚀 Key Technologies Used

- **Apollo Server**: GraphQL server
- **Sequelize**: Database ORM
- **MySQL**: Database
- **JWT**: Authentication
- **Bcrypt**: Password hashing
- **Joi**: Input validation

## 📊 CRUD Operations

| Operation | GraphQL Type | Example |
|-----------|--------------|---------|
| **Create** | Mutation | `createEmployee(input: {...})` |
| **Read** | Query | `employees` or `employee(id: "1")` |
| **Update** | Mutation | `updateEmployee(id: "1", input: {...})` |
| **Delete** | Mutation | `deleteEmployee(id: "1")` |

## 🎯 Interview Points

**"I built a GraphQL API with:"**
- ✅ 5 database tables with relationships
- ✅ Complete CRUD operations
- ✅ JWT authentication
- ✅ Input validation & error handling
- ✅ Single endpoint for all operations
- ✅ Flexible data fetching

**"Key GraphQL benefits I learned:"**
- ✅ No over-fetching (get only needed data)
- ✅ No under-fetching (get related data in one query)
- ✅ Strong type system
- ✅ Self-documenting API
- ✅ Single endpoint

## 🔍 Common GraphQL Patterns

### **Filtering Data**
```graphql
query {
  employees(status: "Active") {
    firstName
  }
}
```

### **Pagination**
```graphql
query {
  employees(first: 10, after: "cursor") {
    firstName
  }
}
```

### **Input Types**
```graphql
input EmployeeInput {
  firstName: String!
  email: String!
}
```

## 🛠️ Development Workflow

1. **Define Schema** (what data is available)
2. **Write Resolvers** (how to get the data)
3. **Test in Playground** (GraphQL UI)
4. **Add to Postman** (for API testing)

## 🎉 What Makes This Project Special

- **Real-world structure** with proper separation
- **Authentication & security** best practices
- **Relationship handling** between entities
- **Error handling** and validation
- **Production-ready** code structure

## 🚀 Next Steps to Learn

1. **Subscriptions** (real-time data)
2. **DataLoader** (solve N+1 problem)
3. **Federation** (microservices)
4. **Caching** strategies
5. **Testing** GraphQL APIs

---

**Remember**: GraphQL is about **asking for exactly what you need** in **one request**! 🎯