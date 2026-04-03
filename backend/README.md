# Task Management System - Backend

This is the backend API for the Task Management assessment from Earnest Data Analytics. It is built using Node.js, Express, TypeScript, and Prisma ORM with SQLite as the database.

## Requirements
- Node.js installed

## Features Implemented
- JWT Authentication (Access Token validation and Refresh Token mechanism via HTTP-only cookies).
- REST API for tasks including Create, Read, Update, Delete, and a specific status toggle endpoint.
- Server-side pagination, searching by title, and filtering by status.
- Secure user registration and login with bcryptjs password hashing.
- Prisma schema for User and Task relational models.

## Setup Instructions

1. Install dependencies
   npm install

2. Environment Variables
   Create a .env file in the root of the backend folder. Add the following keys:
   PORT=5000
   JWT_SECRET=your_jwt_secret_key
   JWT_REFRESH_SECRET=your_jwt_refresh_secret_key

3. Database Setup
   Run the following command to create the SQLite database and run migrations:
   npx prisma migrate dev --name init

4. Run the application
   Start the development server:
   npm run dev

The server will be running on http://localhost:5000.
