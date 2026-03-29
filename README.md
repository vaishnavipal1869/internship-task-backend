# Internship Task: Scalable REST API with Authentication & Role-Based Access

## Overview

This project implements a full-stack application with a secure REST API backend and a basic frontend UI. It includes user authentication with JWT, role-based access control (user/admin), and CRUD operations for tasks.

## Features

### Backend
- User registration and login with password hashing (bcrypt)
- JWT-based authentication
- Role-based access control (user/admin)
- CRUD operations for tasks
- Input validation and sanitization
- Error handling
- API versioning (v1)
- Database: MongoDB

### Frontend
- User registration and login forms
- Protected dashboard
- Task management (create, read, update, delete)
- Responsive UI with Tailwind CSS

### Security
- Password hashing with bcrypt
- JWT token authentication
- Input validation with Joi
- Secure API endpoints

## Tech Stack

- **Backend**: Next.js API Routes, Node.js, MongoDB, Mongoose
- **Frontend**: Next.js, React, Tailwind CSS
- **Authentication**: JWT, bcrypt
- **Validation**: Joi

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or Atlas)

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables in `.env.local`:
   ```
   MONGODB_URI=mongodb://localhost:27017/internship
   JWT_SECRET=your-secret-key
   ```
4. Start MongoDB (if local)
5. Run the development server:
   ```bash
   npm run dev
   ```
6. Open [http://localhost:3000](http://localhost:3000)

## API Documentation

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Tasks
- `GET /api/tasks` - Get all tasks (admin sees all, user sees own)
- `POST /api/tasks` - Create a new task
- `GET /api/tasks/[id]` - Get a specific task
- `PUT /api/tasks/[id]` - Update a task
- `DELETE /api/tasks/[id]` - Delete a task

## Scalability Notes

- **Microservices**: The API can be split into separate services for auth and tasks.
- **Caching**: Implement Redis for caching frequently accessed data.
- **Load Balancing**: Use NGINX or cloud load balancers for distributing traffic.
- **Database**: Use MongoDB Atlas for cloud database with auto-scaling.
- **Deployment**: Containerize with Docker and deploy to Kubernetes or serverless platforms.

## Deployment

The application can be deployed to Vercel, Netlify, or any Node.js hosting platform. For production, use environment variables for secrets and configure MongoDB Atlas.

## License

This project is for internship evaluation purposes.
