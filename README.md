# TaskFlow Frontend

This is the frontend application for the TaskFlow task management system built with Next.js.

## Features

- Modern UI with responsive design
- Authentication using Better Auth
- Task management with CRUD operations
- Dashboard with task statistics
- Professional marketing pages

## Tech Stack

- Next.js 16+ (App Router)
- TypeScript
- Tailwind CSS
- Better Auth for authentication
- Framer Motion for animations
- Lucide React for icons
- Axios for API calls

## Environment Variables

Create a `.env.local` file in the root of the frontend directory with the following variables:

```bash
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
NEXT_PUBLIC_BETTER_AUTH_URL=http://localhost:3000
```

## Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will be available at http://localhost:3000

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run linter

## API Integration

The frontend connects to the backend API at the URL specified in `NEXT_PUBLIC_API_BASE_URL`. The API endpoints follow this pattern:

- `/api/v1/{user_id}/tasks` - Task management endpoints
- Authentication is handled via JWT tokens passed in the Authorization header

## Authentication

Authentication is managed using Better Auth. The application checks for valid sessions and redirects unauthenticated users from protected routes.