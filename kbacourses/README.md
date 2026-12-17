# KBA Courses Management System

## Project Description

KBA Courses is a course management application developed to manage course-related information for Kerala Blockchain Academy (KBA).

The project uses Node.js and Express.js for backend development and MongoDB with Mongoose for database management.

Course details are stored in a MongoDB database.

## Technologies Used

- JavaScript
- Node.js
- Express.js
- MongoDB
- Mongoose

## Database Details

- Database Name: `KBA-COURSE`
- Collection Name: `courses`
- Database: MongoDB

## Course Schema

The course information includes the following fields:

| Field | Description |
|---|---|
| courseName | Name of the course |
| courseDuration | Duration of the course |
| courseFee | Course fee |

## Project Structure

```text
kbacourses/
│
├── adminroute.js
├── models/
├── routes/
├── .env
├── .gitignore
├── index.js
├── package.json
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project folder

```bash
cd kbacourses
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory.

```env
PORT=YOUR PORT NUMBER
MONGODB_URI=your_mongodb_connection_string
```

Replace the connection string with your MongoDB connection URI.

### 5. Start the application

```bash
npm run dev
```

Or:

```bash
npm start
```

## MongoDB Connection

The application uses Mongoose to connect to MongoDB.

Database: `KBA-COURSE`

Collection: `courses`

Mongoose is used to define schemas and interact with course records stored in MongoDB.

## Features

- Course information management.
- MongoDB database integration.
- Mongoose schema-based data management.
- Express.js backend routing.

## Author

Aryanandana V P
