# Frontend Source Code Structure

## 📁 Folder Organization

### `main.tsx` - Application Entry Point
- React app initialization
- Redux store provider
- Router setup
- Material UI theme provider
- **কাজ**: Application এর main entry, সব providers setup করে

### `App.tsx` - Root Component
- Route definitions
- Protected route logic
- Navigation structure
- **কাজ**: সব routes define করে, authentication check করে

### `pages/` - Page Components
- **`auth/`**: Login এবং Register pages
- **`dashboard/`**: Main dashboard with projects list and analytics
- **`project/`**: Project details page with statistics
- **`kanban/`**: Kanban board page with drag & drop
- **কাজ**: Main application pages, user interface

### `components/` - Reusable Components
- **`layout/`**: Main layout with header/navigation
- **`kanban/`**: Kanban board components (Board, TaskCard, TaskModal)
- **কাজ**: Reusable UI components

### `store/` - State Management
- **`api/`**: RTK Query API endpoints
- **`slices/`**: Redux slices for local state
- **`store.ts`**: Redux store configuration
- **কাজ**: Global state management, API calls, caching

## 🔄 Data Flow

1. **User Action** → Component
2. **API Call** → RTK Query (`store/api/`)
3. **Request** → Backend API
4. **Response** → Redux Store
5. **UI Update** → Component re-renders

## 📊 State Management

### Redux Slices (`store/slices/`)
- `authSlice`: User authentication state
- `projectSlice`: Selected project state
- `boardSlice`: Board state (reserved for future)
- `taskSlice`: Task state (reserved for future)

### RTK Query APIs (`store/api/`)
- `authApi`: Authentication API calls
- `projectApi`: Project CRUD operations
- `boardApi`: Board management
- `taskApi`: Task management with drag & drop
- `userApi`: User listing

## 🎨 UI Components

### Material UI
- AppBar, Cards, Dialogs, Buttons
- Form inputs, Selects, TextFields
- Theme configuration

### Tailwind CSS
- Utility classes for styling
- Responsive design
- Custom colors and spacing

### Drag & Drop
- `@dnd-kit` for Kanban board
- Sortable tasks
- Cross-board dragging

## 📈 Charts

- Recharts for analytics
- Bar charts, Pie charts
- Task distribution visualization


