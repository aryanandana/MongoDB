# Employee Management System (Emp DB)

## About the Project

Emp DB is a backend-based Employee Management System developed using **Node.js, Express.js, and MongoDB**. It provides employee management functionalities with role-based authentication and authorization.

The system allows administrators to register, view, update, and delete employee records. Employees can log in using their Employee ID and password.

## Technologies Used

- **Node.js** – JavaScript runtime environment
- **Express.js** – Backend web framework
- **MongoDB** – NoSQL database
- **Mongoose** – MongoDB object modeling
- **JWT** – Authentication
- **Bcrypt** – Password hashing
- **Postman** – API testing

## Features

### Admin
- Admin registration (initial setup)
- Admin login
- Register new employees
- View employee details by Employee ID
- View all employees
- Update employee details
- Update employee email
- Delete employee records

### Employee
- Employee login using Employee ID and password
- Secure password verification

### Security
- JWT-based authentication
- HTTP-only authentication cookie
- Role-based authorization
- Password hashing using Bcrypt
- Admin-only access to employee management routes

## Project Structure

```text
Emp DB/
│
├── Models/
│   └── employeeModel.js
│
├── Router/
│   ├── regroute.js
│   ├── adminreg.js
│   └── employeelog.js
│
├── Middleware/
│   ├── auth.js
│   └── admin.js
│
├── index.js
├── package.json
└── .env
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
```

### 2. Navigate to the Project Folder

```bash
cd "Emp DB"
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root directory.

```env
PORT=YOUR PORT NUMBER
MONGODB_URI=mongodb://localhost:27017/EMPLOYEE-DATA
SECRET_KEY=your_secret_key
```

Replace the MongoDB URI and secret key with your configuration.

### 5. Start the Server

```bash
npm start
```

Or, if no start script is configured:

```bash
node index.js
```

## API Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | `/log` | Initial Admin registration |
| POST | `/employeeLogin` | Admin/Employee login |
| POST | `/registerEmployee` | Register employee |
| GET | `/getEmployeeById/:id` | Get employee by ID |
| GET | `/getAllEmployees` | Get all employees |
| PUT | `/updateEmployee` | Update employee details |
| PATCH | `/updateEmployee1` | Update employee email |
| DELETE | `/deleteEmployee` | Delete employee |

**Note:** Employee management endpoints require Admin authentication and authorization.

## Database

The application uses MongoDB to store employee information.

Each employee record contains:

- Employee Name
- Employee ID
- Email
- Password (hashed)
- User Role

## API Testing

All API endpoints can be tested using **Postman**. Send the required request body and use the authentication cookie for protected routes.
##
Developed as a backend development project to practice Node.js, Express.js, MongoDB, authentication, and CRUD operations.

## Author

Aryanandana
