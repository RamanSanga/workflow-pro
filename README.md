# Workflow Pro - Team Task Manager

A full-stack Team Task Management Web Application built with Next.js, React, TypeScript, Tailwind CSS, MongoDB, Mongoose, and JWT authentication.

The app supports role-based collaboration where admins create projects, add members, assign tasks, and track team progress. Members can view their projects and update assigned tasks.

## Features

- User authentication with JWT
- Admin and Member role-based access
- Project creation and project member management
- Task assignment inside projects
- Task status tracking: pending, in progress, completed
- Priority and due-date tracking
- Dashboard metrics for total, completed, active, and overdue work
- User management for admins
- Messages, notifications, activity logs, and SEO work reports
- MongoDB database with Users, Projects, Assignments, Tasks, Work Logs, Messages, and Notifications

## Tech Stack

- Frontend: Next.js App Router, React, TypeScript, Tailwind CSS, shadcn/Radix UI
- Backend: Next.js route handlers under `app/api`
- Database: MongoDB Atlas or local MongoDB
- ORM/ODM: Mongoose
- Auth: JWT
- Deployment target: Railway

## Environment Variables

Create `.env` in the project root:

```env
MONGODB_URI=mongodb+srv://USER:PASSWORD@CLUSTER.mongodb.net/workflow-pro?retryWrites=true&w=majority
JWT_SECRET=replace-with-a-long-random-secret
JWT_EXPIRY=7d
```

Do not commit real production secrets.

## Local Setup

```bash
npm install
npm run seed
npm run dev
```

Open:

```text
http://localhost:3000
```

## Demo Credentials

```text
Master : master@google.com / password1234
Admin: admin@google.com / password123
Member: khushi@google.com / password123
Member 2: john@google.com / password123
```

In the app, the Member role is shown as Employee.

## Main User Flow

1. Login as Admin.
2. Open Projects.
3. Create a project and select members.
4. Open Task Board.
5. Create an assignment bundle, select the project, assign a member, and add tasks with due dates and priorities.
6. Login as Member.
7. Open Projects or Task Board.
8. Update task status and submit progress/evidence.
9. Check dashboard metrics for progress and overdue work.

## Commands

```bash
npm run dev      # Start development server
npm run build    # Production build
npm run preview  # Start production server after build
npm run seed     # Reset and seed demo data
```

## Important API Routes

```text
POST /api/auth/login
POST /api/auth/register
GET  /api/auth/profile

GET  /api/projects
POST /api/projects
GET  /api/projects/:id
PUT  /api/projects/:id
PUT  /api/projects/:id/members
DELETE /api/projects/:id/members/:userId

GET  /api/tasks
POST /api/tasks
PUT  /api/tasks/:id
GET  /api/assignments/:id/tasks

GET  /api/admin/users
GET  /api/admin/activity-logs
GET  /api/health
```

## Railway Deployment

1. Push this project to GitHub.
2. Create a new Railway project.
3. Select Deploy from GitHub repo.
4. Add these environment variables in Railway:

```env
MONGODB_URI=your-mongodb-atlas-uri
JWT_SECRET=your-production-jwt-secret
JWT_EXPIRY=7d
```

5. Make sure MongoDB Atlas Network Access allows Railway connections. For testing, allow:

```text
0.0.0.0/0
```

6. Railway should use:

```text
Build command: npm run build
Start command: npm run preview
```

7. After deployment, open the public Railway URL and test login.

## Notes For Submission

- The app is deployed as one full-stack Next.js application.
- Frontend and backend use the same public URL.
- API calls are made through `/api`.
- Demo seed data is only for testing. For production, create real users and replace demo passwords.
