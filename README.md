# Project Management Backend

A RESTful backend API for a Project Management application built with **Node.js, Express.js, MongoDB, and JavaScript**.

The API provides user authentication, project management, and task management functionality. It uses JWT-based authentication to protect private routes and middleware for request validation and authentication.

## 1. Features

### Authentication
- User registration.
- User login.
- Password hashing.
- JWT-based authentication.
- Protected API routes.
- Request validation.

### Project Management
- Create projects.
- Get all projects.
- Update existing projects.
- Delete projects.
- Associate projects with authenticated users.

### Task Management
- Create tasks inside projects.
- Get tasks belonging to a project.
- Update existing tasks.
- Delete tasks.
- Manage task status and due dates.

### Additional Features
- RESTful API architecture.
- Express middleware.
- Request validation.
- MongoDB database integration.
- Authentication and authorization middleware.

## 2. Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| MongoDB | NoSQL database |
| Mongoose | MongoDB object modeling |
| JSON Web Token (JWT) | Authentication |
| bcrypt | Password hashing |
| Zod | Request validation |
| dotenv | Environment configuration |
| CORS | Cross-origin resource sharing |

## 3. Requirements

Before starting, make sure you have installed:

- Node.js 20.9 or later
- npm
- MongoDB (local installation or MongoDB Atlas)
- Git

Check your installed versions:

## 4. Installation and Setup

### Step 1: Clone the Repository

```bash
git clone https://github.com/MukeshGit9/backend_project_management.git
```

Navigate to the backend directory:

```bash
cd backend_project_management
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Configure Environment Variables

Create a `.env` file in the project root.

```env
PORT=4000
MONGO_URL=mongodb+srv://mukeshkumar2792000_db_user:ckR6svhBmgO3w5px@projectmanagementcluste.9uxrxul.mongodb.net/project_management_db
AUTH_SECRET=project_management_secret
```

Update the values according to your environment and backend configuration i will share my credetials for smooth run.

### Step 4: Start the Backend Server

For development:

```bash
npm run dev
```

For production:

```bash
npm start
```

The API will be available at:

```text
http://localhost:4000
```

The API base URL is:

```text
http://localhost:4000/api/v1
```

## 5. Environment Configuration

The project uses environment variables to manage configuration and sensitive information.

| Variable | Description |
|---|---|
| `PORT` | Port on which the server runs |
| `MONGO_URL` | MongoDB connection string |
| `AUTH_SECRET` | Secret key used to sign JWTs |

## 6. API Endpoints

Base URL:

```text
http://localhost:4000/api/v1
```

### Authentication APIs

Authentication endpoints are public and do not require a JWT.

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/auth/signup` | Register a new user | Public |
| POST | `/auth/login` | Login an existing user | Public |

#### 1. Register User

**Endpoint:**

```http
POST /api/v1/auth/signup
```

**Request Body:**

```json
{
  "name": "Mukesh Kumar",
  "email": "mukesh@example.com",
  "password": "password123"
}
```

The `name` field is optional.

**Successful Response:**

```json
{
  "success": true,
  "message": "User created successfully!",
  "data": {
    "_id": "USER_ID",
    "name": "Mukesh Kumar",
    "email": "mukesh@example.com",
    "createdAt": "TIMESTAMP",
    "updatedAt": "TIMESTAMP"
  }
}
```

#### 2. Login User

**Endpoint:**

```http
POST /api/v1/auth/login
```

**Request Body:**

```json
{
  "email": "mukesh@example.com",
  "password": "password123"
}
```

**Successful Response:**

```json
{
  "success": true,
  "message": "User logged in successfully!",
  "data": {
    "id": "USER_ID",
    "name": "Mukesh Kumar",
    "email": "mukesh@example.com",
    "token": "JWT_TOKEN"
  }
}
```

The returned JWT must be included in the Authorization header when accessing protected endpoints.

---

### Project APIs

All project endpoints require authentication.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/project` | Create a project |
| GET | `/projects` | Get all projects |
| PUT | `/project/:projectId` | Update a project |
| DELETE | `/project/:projectId` | Delete a project |

#### 1. Create Project

**Endpoint:**

```http
POST /api/v1/project
```

**Request Headers:**

```http
Authorization: Bearer JWT_TOKEN
Content-Type: application/json
```

**Request Body:**

```json
{
  "title": "Project Management Application",
  "description": "A web application to manage projects and tasks.",
  "userId": "USER_ID"
}
```

#### 2. Get All Projects

**Endpoint:**

```http
GET /api/v1/projects
```

**Request Headers:**

```http
Authorization: Bearer JWT_TOKEN
```

Returns the projects available to the authenticated user.

#### 3. Update Project

**Endpoint:**

```http
PUT /api/v1/project/:projectId
```

**Request Body:**

```json
{
  "title": "Updated Project Title",
  "description": "Updated project description.",
  "userId": "USER_ID"
}
```

Replace `:projectId` with the actual project ID.

#### 4. Delete Project

**Endpoint:**

```http
DELETE /api/v1/project/:projectId
```

Replace `:projectId` with the actual project ID.

---

### Task APIs

All task endpoints require authentication.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/task` | Create a task |
| GET | `/tasks/:projectId` | Get tasks for a project |
| PUT | `/task/:taskId` | Update a task |
| DELETE | `/task/:taskId` | Delete a task |

#### 1. Create Task

**Endpoint:**

```http
POST /api/v1/task
```

**Request Body:**

```json
{
  "title": "Develop Login Page",
  "description": "Create a responsive login page.",
  "status": "todo",
  "dueDate": "2026-12-15T00:00:00.000Z",
  "projectId": "PROJECT_ID"
}
```

Available task statuses:

- `todo`
- `in-progress`
- `done`

#### 2. Get Tasks by Project

**Endpoint:**

```http
GET /api/v1/tasks/:projectId
```

Replace `:projectId` with the actual project ID.

Returns tasks associated with the specified project.

#### 3. Update Task

**Endpoint:**

```http
PUT /api/v1/task/:taskId
```

**Request Body:**

```json
{
  "title": "Updated Task Title",
  "description": "Updated task description.",
  "status": "in-progress",
  "dueDate": "2026-12-20T00:00:00.000Z",
  "projectId": "PROJECT_ID"
}
```

Replace `:taskId` with the actual task ID.

#### 4. Delete Task

**Endpoint:**

```http
DELETE /api/v1/task/:taskId
```

Replace `:taskId` with the actual task ID.

---
