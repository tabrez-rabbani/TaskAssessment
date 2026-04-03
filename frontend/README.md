# Task Management System - Frontend

This is the frontend application for the Task Management assessment from Earnest Data Analytics. It is built with Next.js (App Router), React, TypeScript, and Tailwind CSS.

## Requirements
- Node.js installed
- The backend server must be running on port 5000 for API requests to work.

## Features Implemented
- Fully functional authentication pages (Login and Register).
- Protected dashboard route accessible only to authenticated users.
- React Context for managing global user authentication state.
- Axios interceptors that automatically handle Access Token attachment and seamless token refreshing upon expiration.
- Clean and responsive dashboard with task creation, editing, deleting and status toggling.
- Full UI integration with backend pagination, status filtering, and searching.

## Setup Instructions

1. Install dependencies
   npm install

2. Run the dashboard
   Start the development server:
   npm run dev

Open http://localhost:3000 in your browser to interact with the application. Make sure the backend API is also running concurrently to ensure all data is fetched correctly.
