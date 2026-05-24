# PayrollPro - Payroll Management System

A full-stack MERN application for managing employee payroll operations built with MongoDB, Express.js, React.js, and Node.js.

## Features

- JWT-based Authentication (Admin and Employee roles)
- Employee Management (Add, View, Delete)
- Payroll Generation and Management
- Dashboard with summary statistics
- Role-based access control
- Responsive UI with Tailwind CSS

## Tech Stack

- **Frontend:** React.js, Tailwind CSS, Axios, React Router DOM
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **Auth:** JWT, bcryptjs

## Project Structure

```
payroll-management-system/
├── client/          # React frontend
│   ├── src/
│   │   ├── context/ # Auth context
│   │   ├── pages/   # Login, Dashboard, Employees, Payroll
│   │   └── utils/   # API calls
└── server/          # Node.js backend
    ├── config/      # Database connection
    ├── middleware/  # Auth middleware
    ├── models/      # User, Employee, Payroll schemas
    └── routes/      # Auth, Employee, Payroll routes
```

## Setup Instructions

### 1. Clone the repository
```bash
git clone https://github.com/aaniya22/payroll-management-system.git
cd payroll-management-system
```

### 2. Backend Setup
```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder:
```
MONGO_URI=mongodb://localhost:27017/payrolldb
JWT_SECRET=payroll_secret_key_2024
PORT=5000
```

Start the backend:
```bash
npm run dev
```

### 3. Frontend Setup
```bash
cd client
npm install
npm start
```

### 4. Create Admin Account
```bash
cd server
node createAdmin.js
```

## Default Admin Login

- **Email:** admin@payroll.com
- **Password:** admin123

## API Endpoints

### Auth
- POST `/api/auth/register` - Register user
- POST `/api/auth/login` - Login user

### Employees
- GET `/api/employees` - Get all employees
- POST `/api/employees` - Add employee
- PUT `/api/employees/:id` - Update employee
- DELETE `/api/employees/:id` - Delete employee

### Payroll
- GET `/api/payroll` - Get all payrolls
- POST `/api/payroll` - Generate payroll
- PUT `/api/payroll/:id` - Update payroll status
- DELETE `/api/payroll/:id` - Delete payroll
