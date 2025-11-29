# NexTask - Modern Kanban Project Management Tool

A complete, production-ready Kanban-style project management application built with modern technologies. Manage projects, boards, and tasks with an intuitive drag-and-drop interface.

![NexTask](https://via.placeholder.com/800x400?text=NexTask+Kanban+Board)

## 🚀 Features

- **Project Management**: Create and manage multiple projects
- **Kanban Boards**: Organize tasks in customizable boards (Todo, In Progress, Done, etc.)
- **Drag & Drop**: Intuitive task reordering within and across boards
- **Task Assignment**: Assign tasks to team members
- **Role-Based Access**: Admin and member roles with appropriate permissions
- **Analytics Dashboard**: Visual charts and statistics for projects and tasks
- **Modern UI**: Clean, minimal design inspired by Linear and Trello
- **Real-time Updates**: Optimistic UI updates with rollback on failure

## 🛠️ Tech Stack

### Backend
- **Node.js** + **TypeScript**
- **Express.js** - Web framework
- **PostgreSQL** - Database
- **Prisma ORM** - Database toolkit
- **JWT** - Authentication (access + refresh tokens)
- **bcrypt** - Password hashing
- **Zod** - Schema validation

### Frontend
- **React** + **TypeScript**
- **Vite** - Build tool
- **Redux Toolkit** + **RTK Query** - State management
- **Tailwind CSS** - Utility-first CSS
- **Material UI** - Component library
- **React Router** - Routing
- **@dnd-kit** - Drag and drop
- **Recharts** - Data visualization

## 📋 Prerequisites

- Node.js (v18 or higher)
- PostgreSQL (v14 or higher)
- npm or yarn

## 🏗️ Architecture

```
NexTask/
├── backend/
│   ├── src/
│   │   ├── routes/          # API routes
│   │   ├── middleware/      # Auth & error handling
│   │   ├── utils/           # JWT, validation
│   │   └── prisma/          # Seed data
│   ├── prisma/
│   │   └── schema.prisma    # Database schema
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── pages/           # Page components
│   │   ├── components/      # Reusable components
│   │   ├── store/           # Redux store & API
│   │   └── App.tsx
│   └── package.json
└── README.md
```

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone <repository-url>
cd NexTask
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file (copy from .env.example)
# Update DATABASE_URL with your PostgreSQL credentials

# Generate Prisma Client
npm run prisma:generate

# Run database migrations
npm run prisma:migrate

# Seed the database with sample data
npm run prisma:seed

# Start the development server
npm run dev
```

The backend will run on `http://localhost:5000`

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

The frontend will run on `http://localhost:5173`

### 4. Environment Variables

#### Backend (.env)

```env
DATABASE_URL="postgresql://postgres:1234@localhost:5432/nextask_db?schema=public"
JWT_SECRET="your-super-secret-jwt-key-change-in-production"
JWT_REFRESH_SECRET="your-super-secret-refresh-key-change-in-production"
PORT=5000
NODE_ENV=development
FRONTEND_URL="http://localhost:5173"
```

#### Frontend

No environment variables required for development. The Vite proxy is configured to forward `/api` requests to the backend.

## 📊 Database Schema

### Models

- **User**: id, name, email, passwordHash, role, timestamps
- **Project**: id, name, description, ownerId, timestamps
- **Board**: id, name, projectId, position, timestamps
- **Task**: id, title, description, projectId, boardId, assigneeId, priority, dueDate, position, timestamps

## 🔐 Authentication

The application uses JWT-based authentication with access and refresh tokens:

- **Access Token**: Short-lived (15 minutes), used for API requests
- **Refresh Token**: Long-lived (7 days), used to obtain new access tokens

### Sample Credentials (from seed data)

- **Admin**: `admin@nextask.com` / `admin123`
- **Member 1**: `john@nextask.com` / `member123`
- **Member 2**: `jane@nextask.com` / `member123`

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/refresh` - Refresh access token
- `POST /api/auth/logout` - Logout user

### Projects
- `GET /api/projects` - Get all projects
- `POST /api/projects` - Create project
- `GET /api/projects/:id` - Get project by ID
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Boards
- `POST /api/boards/projects/:projectId` - Create board
- `PUT /api/boards/:id` - Update board
- `DELETE /api/boards/:id` - Delete board
- `PATCH /api/boards/reorder` - Reorder boards

### Tasks
- `POST /api/tasks/boards/:boardId` - Create task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task
- `PATCH /api/tasks/reorder` - Reorder task (drag & drop)
- `PATCH /api/tasks/:id/assign` - Assign task to user

## 🎨 UI Components

### Pages
- **Login/Register**: Authentication pages
- **Dashboard**: Project list with analytics charts
- **Project Details**: Project overview with statistics
- **Kanban Board**: Drag-and-drop task management

### Key Features
- Responsive design
- Dark mode support (via Material UI theme)
- Smooth animations
- Optimistic updates
- Error handling and rollback

## 🚢 Deployment

### Backend (Render)

1. Create a new **Web Service** on Render
2. Connect your GitHub repository
3. Set build command: `cd backend && npm install && npm run build`
4. Set start command: `cd backend && npm start`
5. Add environment variables:
   - `DATABASE_URL` (from Render PostgreSQL)
   - `JWT_SECRET`
   - `JWT_REFRESH_SECRET`
   - `NODE_ENV=production`
   - `FRONTEND_URL` (your frontend URL)
6. Run migrations: `cd backend && npx prisma migrate deploy`

### Frontend (Vercel/Netlify)

#### Vercel
1. Import your GitHub repository
2. Set root directory to `frontend`
3. Build command: `npm run build`
4. Output directory: `dist`
5. Add environment variable: `VITE_API_URL` (your backend URL)

#### Netlify
1. Import your GitHub repository
2. Set base directory to `frontend`
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Add environment variable: `VITE_API_URL` (your backend URL)

### Database (Render PostgreSQL)

1. Create a new PostgreSQL database on Render
2. Copy the connection string to `DATABASE_URL`
3. Run migrations: `npx prisma migrate deploy`

## 🧪 Development

### Running Tests

```bash
# Backend tests (when implemented)
cd backend
npm test

# Frontend tests (when implemented)
cd frontend
npm test
```

### Code Quality

```bash
# Backend linting
cd backend
npm run lint

# Frontend linting
cd frontend
npm run lint
```

## 📝 Scripts

### Backend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run prisma:generate` - Generate Prisma Client
- `npm run prisma:migrate` - Run migrations
- `npm run prisma:seed` - Seed database
- `npm run prisma:studio` - Open Prisma Studio

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🎯 Roadmap

- [ ] Real-time collaboration with WebSockets
- [ ] File attachments for tasks
- [ ] Comments and activity feed
- [ ] Email notifications
- [ ] Advanced filtering and search
- [ ] Project templates
- [ ] Time tracking
- [ ] Mobile app

## 📸 Screenshots

### Dashboard
![Dashboard](https://via.placeholder.com/800x500?text=Dashboard+with+Analytics)

### Kanban Board
![Kanban Board](https://via.placeholder.com/800x500?text=Kanban+Board+with+Drag+and+Drop)

### Project Details
![Project Details](https://via.placeholder.com/800x500?text=Project+Details+Page)

## 💬 Support

For support, email support@nextask.com or create an issue in the repository.

## 🙏 Acknowledgments

- Inspired by Linear, Trello, and Asana
- Built with modern web technologies
- Designed for productivity and collaboration

---

Made with ❤️ by the NexTask team


