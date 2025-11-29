import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create admin user
  const adminPasswordHash = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@nextask.com' },
    update: {},
    create: {
      name: 'Admin User',
      email: 'admin@nextask.com',
      passwordHash: adminPasswordHash,
      role: 'admin'
    }
  });

  // Create member users
  const member1PasswordHash = await bcrypt.hash('member123', 10);
  const member1 = await prisma.user.upsert({
    where: { email: 'john@nextask.com' },
    update: {},
    create: {
      name: 'John Doe',
      email: 'john@nextask.com',
      passwordHash: member1PasswordHash,
      role: 'member'
    }
  });

  const member2PasswordHash = await bcrypt.hash('member123', 10);
  const member2 = await prisma.user.upsert({
    where: { email: 'jane@nextask.com' },
    update: {},
    create: {
      name: 'Jane Smith',
      email: 'jane@nextask.com',
      passwordHash: member2PasswordHash,
      role: 'member'
    }
  });

  // Create demo project
  const project = await prisma.project.upsert({
    where: { id: 'demo-project-id' },
    update: {},
    create: {
      id: 'demo-project-id',
      name: 'Website Redesign',
      description: 'Complete redesign of company website with modern UI/UX',
      ownerId: admin.id
    }
  });

  // Create boards
  const todoBoard = await prisma.board.upsert({
    where: { id: 'todo-board-id' },
    update: {},
    create: {
      id: 'todo-board-id',
      name: 'Todo',
      projectId: project.id,
      position: 0
    }
  });

  const inProgressBoard = await prisma.board.upsert({
    where: { id: 'inprogress-board-id' },
    update: {},
    create: {
      id: 'inprogress-board-id',
      name: 'In Progress',
      projectId: project.id,
      position: 1
    }
  });

  const reviewBoard = await prisma.board.upsert({
    where: { id: 'review-board-id' },
    update: {},
    create: {
      id: 'review-board-id',
      name: 'In Review',
      projectId: project.id,
      position: 2
    }
  });

  const doneBoard = await prisma.board.upsert({
    where: { id: 'done-board-id' },
    update: {},
    create: {
      id: 'done-board-id',
      name: 'Done',
      projectId: project.id,
      position: 3
    }
  });

  // Create tasks
  const tasks = [
    {
      title: 'Design homepage mockup',
      description: 'Create initial design mockup for the homepage with modern layout',
      boardId: todoBoard.id,
      assigneeId: member1.id,
      priority: 'high' as const,
      position: 0
    },
    {
      title: 'Set up development environment',
      description: 'Configure React, TypeScript, and Tailwind CSS',
      boardId: todoBoard.id,
      assigneeId: member2.id,
      priority: 'medium' as const,
      position: 1
    },
    {
      title: 'Implement user authentication',
      description: 'Add login and registration functionality',
      boardId: inProgressBoard.id,
      assigneeId: member1.id,
      priority: 'high' as const,
      position: 0
    },
    {
      title: 'Create API endpoints',
      description: 'Build RESTful API for project management',
      boardId: inProgressBoard.id,
      assigneeId: member2.id,
      priority: 'urgent' as const,
      position: 1
    },
    {
      title: 'Write unit tests',
      description: 'Add comprehensive test coverage',
      boardId: reviewBoard.id,
      assigneeId: member1.id,
      priority: 'medium' as const,
      position: 0
    },
    {
      title: 'Deploy to production',
      description: 'Set up CI/CD pipeline and deploy',
      boardId: doneBoard.id,
      assigneeId: admin.id,
      priority: 'low' as const,
      position: 0
    }
  ];

  for (const task of tasks) {
    await prisma.task.upsert({
      where: {
        id: `task-${task.title.toLowerCase().replace(/\s+/g, '-')}`
      },
      update: {},
      create: {
        id: `task-${task.title.toLowerCase().replace(/\s+/g, '-')}`,
        ...task,
        projectId: project.id,
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days from now
      }
    });
  }

  console.log('✅ Seeding completed!');
  console.log('\n📝 Sample credentials:');
  console.log('Admin: admin@nextask.com / admin123');
  console.log('Member 1: john@nextask.com / member123');
  console.log('Member 2: jane@nextask.com / member123');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });


