# API Routes

## 🔐 Authentication Routes (`auth.routes.ts`)

**Base Path**: `/api/auth`

- `POST /register` - নতুন user registration
- `POST /login` - User login (returns JWT tokens)
- `POST /refresh` - Access token refresh
- `POST /logout` - User logout

**কাজ**: User authentication এবং token management

## 📁 Project Routes (`project.routes.ts`)

**Base Path**: `/api/projects`

- `GET /` - সব projects list (user এর own বা assigned)
- `GET /:id` - Single project details with boards and tasks
- `POST /` - নতুন project create
- `PUT /:id` - Project update
- `DELETE /:id` - Project delete

**কাজ**: Project management (CRUD operations)

## 📋 Board Routes (`board.routes.ts`)

**Base Path**: `/api/boards`

- `POST /projects/:projectId` - নতুন board create
- `PUT /:id` - Board update
- `DELETE /:id` - Board delete
- `PATCH /reorder` - Boards reorder (position change)

**কাজ**: Kanban board columns management

## ✅ Task Routes (`task.routes.ts`)

**Base Path**: `/api/tasks`

- `POST /boards/:boardId` - নতুন task create
- `PUT /:id` - Task update
- `DELETE /:id` - Task delete
- `PATCH /reorder` - Task reorder (drag & drop)
- `PATCH /:id/assign` - Task assign to user

**কাজ**: Task management, drag & drop, assignment

## 👥 User Routes (`user.routes.ts`)

**Base Path**: `/api/users`

- `GET /` - সব users list (for task assignment)

**কাজ**: User listing for dropdown/selection

## 🔒 Authentication Required

সব routes (except `/api/auth/*`) require JWT token in header:
```
Authorization: Bearer <access_token>
```


