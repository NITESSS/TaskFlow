# TaskFlow – Task Tracker Application

TaskFlow is a full-stack task management application built using the MERN stack. It allows users to create, organize, prioritize and track their personal tasks through a responsive dashboard.

## Features

- User registration and login
- JWT-based authentication
- Password hashing using bcrypt
- User-specific task management
- Create, read, update and delete tasks
- Search tasks by title
- Filter tasks by status and priority
- Sort tasks by due date
- Server-side pagination
- Dashboard with task statistics
- Input validation and error handling
- Loading and empty states
- Responsive user interface

## Tech Stack

| Category | Technologies |
|----------|--------------|
| Frontend | React.js, Vite, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| API Integration | Axios |
| Validation | Express Validator |
| Icons | Lucide React |

## Project Structure

```text
tasky/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.jsx
│   ├── .env.example
│   └── package.json
├── .gitignore
└── README.md
```

## Prerequisites

- Node.js 22.17.1 or compatible version
- npm
- MongoDB Community Server
- Git

## Installation and Setup

Clone or download the repository and open the project directory.

### 1. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory using `.env.example` as a reference.

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/taskflow
JWT_SECRET=
```

Generate a secure JWT secret using the following command.

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Copy the generated value into JWT_SECRET in your local `.env` file.

Ensure that MongoDB is running locally.

Start the backend server.

```bash
npm run dev
```

Backend URL: http://localhost:5000

### 2. Frontend Setup

Open a new terminal from the project root.

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend directory using `.env.example` as a reference.

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend development server.

```bash
npm run dev
```

Frontend URL: http://localhost:5173

## API Documentation

### Authentication Endpoints

| Method | Endpoint | Description | Authentication |
|--------|----------|-------------|----------------|
| POST | /api/auth/register | Register a new user | No |
| POST | /api/auth/login | Login an existing user | No |
| GET | /api/auth/me | Get current user details | Yes |

### Task Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/tasks | Create a new task |
| GET | /api/tasks | Retrieve tasks |
| PUT | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |
| GET | /api/tasks/summary | Retrieve task statistics |

All task endpoints require a valid JWT token.

Include the following header with authenticated requests.

```text
Authorization: Bearer <token>
```

## Search, Filtering and Pagination

| Parameter | Description | Example |
|-----------|-------------|---------|
| search | Search by task title | Dashboard |
| status | Filter by status | Pending |
| priority | Filter by priority | High |
| sort | Sort by due date | asc or desc |
| page | Page number | 1 |
| limit | Tasks per page | 5 |

### Example Request

```http
GET /api/tasks?search=Dashboard&status=Pending&priority=High&sort=asc&page=1&limit=5
```

## Sample Data

Register an account and create the following sample tasks using the dashboard or the POST /api/tasks endpoint.

### Task 1

```json
{
  "title": "Design Responsive Dashboard",
  "description": "Create a mobile-friendly dashboard using React.",
  "status": "Pending",
  "priority": "High",
  "dueDate": "2027-01-05"
}
```

### Task 2

```json
{
  "title": "Test REST APIs",
  "description": "Test authentication and CRUD endpoints.",
  "status": "In Progress",
  "priority": "Medium",
  "dueDate": "2027-01-07"
}
```

### Task 3

```json
{
  "title": "Prepare Documentation",
  "description": "Complete project setup instructions.",
  "status": "Completed",
  "priority": "Low",
  "dueDate": "2027-01-10"
}
```

### Example Summary Response

```json
{
  "total": 3,
  "pending": 1,
  "inProgress": 1,
  "completed": 1
}
```

## Technical Decisions

### Authentication and Security

JWT is used for stateless authentication. Passwords are hashed using bcrypt before being stored in MongoDB. Authentication tokens are stored in sessionStorage on the client.

### User Data Isolation

Each task is associated with its owner's MongoDB ObjectId. Task queries include the authenticated user's ID to prevent unauthorized access to other users' tasks.

### Database Indexing

A compound index is created on the user and dueDate fields to support user-specific queries and sorting.

```javascript
taskSchema.index({ user: 1, dueDate: 1 });
```

### MongoDB Aggregation

The aggregation pipeline uses `$match`, `$group` and `$sum` to calculate task counts for each status.

### Search and Performance

Server-side filtering, sorting and pagination reduce the amount of data transferred to the frontend. Search requests are debounced by 300 milliseconds to reduce unnecessary API calls.

### Component Reusability

Reusable React components are used for task cards, filters, pagination, summary cards and task forms. A single form handles both task creation and editing.

## Available Scripts

### Backend

| Command | Description |
|---------|-------------|
| npm run dev | Start development server |
| npm start | Start backend server |

### Frontend

| Command | Description |
|---------|-------------|
| npm run dev | Start development server |
| npm run build | Generate production build |
| npm run lint | Run ESLint checks |

## Limitations and Future Improvements

- Automated unit and integration tests are not included.
- Frontend route guards are not implemented. Authentication is enforced by the backend APIs.
- Sample tasks are provided for manual creation.
- Refresh token functionality is not implemented.

## Author

**Nitesh Kumar**