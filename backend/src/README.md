# Backend Source Code Structure

## 📁 Folder Organization

### `index.ts` - Main Application Entry Point
- Express app configuration
- Middleware setup (CORS, JSON parsing)
- Route registration
- Server startup
- **কাজ**: Application এর main entry point, সব routes এবং middleware এখানে register করা হয়

### `routes/` - API Route Handlers
- **`auth.routes.ts`**: Authentication endpoints (register, login, refresh, logout)
- **`project.routes.ts`**: Project CRUD operations (create, read, update, delete)
- **`board.routes.ts`**: Board management (create, update, delete, reorder)
- **`task.routes.ts`**: Task management (create, update, delete, reorder, assign)
- **`user.routes.ts`**: User listing for task assignment
- **কাজ**: সব API endpoints এখানে define করা, request handle করে database operations করে

### `middleware/` - Request Middleware
- **`auth.ts`**: JWT token verification, role-based access control
- **`errorHandler.ts`**: Global error handling middleware
- **কাজ**: Request এর আগে authentication check করে, errors handle করে

### `utils/` - Utility Functions
- **`jwt.ts`**: JWT token generation and verification
- **`validation.ts`**: Zod schemas for request validation
- **কাজ**: Reusable utility functions (JWT, validation)

### `prisma/` - Database
- **`seed.ts`**: Database seeding script (creates sample data)
- **কাজ**: Database এ initial data insert করে (users, projects, tasks)

## 🔄 Request Flow

1. **Request comes in** → `index.ts`
2. **Authentication check** → `middleware/auth.ts`
3. **Route handler** → `routes/*.routes.ts`
4. **Validation** → `utils/validation.ts`
5. **Database operation** → Prisma Client
6. **Response sent** → Client

## 🔐 Security

- JWT tokens for authentication
- Password hashing with bcrypt
- Role-based access control (admin/member)
- Input validation with Zod

## 📊 Database Models

- **User**: Authentication and user management
- **Project**: Project information
- **Board**: Kanban board columns
- **Task**: Individual tasks with assignments


