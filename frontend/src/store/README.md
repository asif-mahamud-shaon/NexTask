# State Management

## 🔄 Redux Store (`store.ts`)

**কাজ**: Redux store configuration, সব reducers combine করে

### Reducers:
- `auth`: Authentication state
- `project`: Project state
- `board`: Board state
- `task`: Task state
- `api`: RTK Query API reducer

## 📡 RTK Query APIs (`api/`)

### `api.ts` - Base API Configuration
- Base query setup
- JWT token injection
- Error handling
- **কাজ**: RTK Query base configuration

### `authApi.ts`
- `register`: User registration
- `login`: User login
- `refresh`: Token refresh
- `logout`: User logout
- **কাজ**: Authentication API calls

### `projectApi.ts`
- `getProjects`: Get all projects
- `getProject`: Get single project
- `createProject`: Create project
- `updateProject`: Update project
- `deleteProject`: Delete project
- **কাজ**: Project CRUD operations

### `boardApi.ts`
- `createBoard`: Create board
- `updateBoard`: Update board
- `deleteBoard`: Delete board
- `reorderBoards`: Reorder boards
- **কাজ**: Board management

### `taskApi.ts`
- `createTask`: Create task
- `updateTask`: Update task
- `deleteTask`: Delete task
- `reorderTask`: Drag & drop reorder
- `assignTask`: Assign task to user
- **কাজ**: Task management with drag & drop

### `userApi.ts`
- `getUsers`: Get all users
- **কাজ**: User listing for assignment

## 🗂️ Redux Slices (`slices/`)

### `authSlice.ts`
- User state
- Access/refresh tokens
- Authentication status
- **কাজ**: Authentication state management

### `projectSlice.ts`
- Selected project state
- **কাজ**: Current project tracking

### `boardSlice.ts` & `taskSlice.ts`
- Reserved for future local state
- **কাজ**: Future state management

## 🔄 Data Flow

1. Component calls RTK Query hook
2. RTK Query makes API request
3. Response cached in Redux store
4. Component re-renders with new data
5. Optimistic updates for better UX


