# Team Task Manager

A full-stack project and task management application with role-based access control (Admin/Member).

## Features

- **Authentication**: Secure signup/login with JWT
- **Project Management**: Create, edit, and delete projects
- **Team Management**: Add members to projects
- **Task Management**: Create, assign, and track tasks
- **Dashboard**: View task statistics and progress
- **Role-Based Access Control**: Admin and Member roles
- **Status Tracking**: To Do, In Progress, Review, Done
- **Priority Levels**: Low, Medium, High
- **Due Dates**: Track overdue tasks

## Tech Stack

- **Frontend**: React, Vite, React Router
- **Backend**: Node.js, Express
- **Database**: MongoDB
- **Authentication**: JWT, bcryptjs

## Getting Started

### Prerequisites

- Node.js (v18+)
- MongoDB (local or Atlas)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd team-task-manager
```

2. Install server dependencies:
```bash
cd server
npm install
```

3. Install client dependencies:
```bash
cd ../client
npm install
```

4. Configure environment variables:
```bash
cd ../server
# Edit .env file with your MongoDB URI and JWT secret
```

5. Run the development server:
```bash
# From root directory
npm run dev
```

The API will run on `http://localhost:5000` and the client on `http://localhost:3000`.

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Projects
- `GET /api/projects` - Get all projects
- `POST /api/projects` - Create project
- `GET /api/projects/:id` - Get project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Tasks
- `GET /api/projects/:projectId/tasks` - Get all tasks
- `POST /api/projects/:projectId/tasks` - Create task
- `PUT /api/projects/:projectId/tasks/:id` - Update task
- `DELETE /api/projects/:projectId/tasks/:id` - Delete task

### Dashboard
- `GET /api/dashboard/stats` - Get statistics
- `GET /api/dashboard/my-tasks` - Get my tasks

## Deployment

### Railway Deployment

1. Create a Railway account at railway.app

2. Install Railway CLI:
```bash
npm install -g @railway/cli
```

3. Login to Railway:
```bash
railway login
```

4. Initialize Railway project:
```bash
railway init
```

5. Add MongoDB database:
```bash
railway add database
```

6. Set environment variables in Railway dashboard:
   - `MONGODB_URI` - Your MongoDB Atlas connection string
   - `JWT_SECRET` - A random string for JWT signing
   - `NODE_ENV` - production

7. Deploy:
```bash
 railway deploy
```

### Environment Variables for Production

```
PORT=5000
NODE_ENV=production
MONGODB_URI=your-mongodb-atlas-uri
JWT_SECRET=your-secure-jwt-secret
```

## Project Structure

```
team-task-manager/
├── server/
│   ├── config/
│   │   └── db.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Project.js
│   │   └── Task.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── users.js
│   │   ├── projects.js
│   │   └── dashboard.js
│   ├── validation/
│   │   └── validation.js
│   ├── server.js
│   └── package.json
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── App.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── README.md
└── package.json
```

## License

ISC
