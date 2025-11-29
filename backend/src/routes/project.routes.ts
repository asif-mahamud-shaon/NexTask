import express from 'express';
import { AuthRequest } from '../middleware/auth';
import { projectSchema } from '../utils/validation';
import prisma from '../config/database';

const router = express.Router();

// Get all projects (user's own projects or projects they're assigned to)
router.get('/', async (req: AuthRequest, res) => {
  const userId = req.userId!;

  const projects = await prisma.project.findMany({
    where: {
      OR: [
        { ownerId: userId },
        {
          tasks: {
            some: {
              assigneeId: userId
            }
          }
        }
      ]
    },
    include: {
      owner: {
        select: {
          id: true,
          name: true,
          email: true
        }
      },
      boards: {
        orderBy: { position: 'asc' }
      },
      _count: {
        select: {
          tasks: true,
          boards: true
        }
      }
    },
    orderBy: { createdAt: 'desc' }
  });

  res.json(projects);
});

// Get single project
router.get('/:id', async (req: AuthRequest, res) => {
  const { id } = req.params;
  const userId = req.userId!;

  const project = await prisma.project.findFirst({
    where: {
      id,
      OR: [
        { ownerId: userId },
        {
          tasks: {
            some: {
              assigneeId: userId
            }
          }
        }
      ]
    },
    include: {
      owner: {
        select: {
          id: true,
          name: true,
          email: true
        }
      },
      boards: {
        orderBy: { position: 'asc' },
        include: {
          tasks: {
            orderBy: { position: 'asc' },
            include: {
              assignee: {
                select: {
                  id: true,
                  name: true,
                  email: true
                }
              }
            }
          }
        }
      },
      tasks: {
        include: {
          assignee: {
            select: {
              id: true,
              name: true,
              email: true
            }
          },
          board: {
            select: {
              id: true,
              name: true
            }
          }
        }
      }
    }
  });

  if (!project) {
    return res.status(404).json({ error: 'Project not found' });
  }

  res.json(project);
});

// Create project
router.post('/', async (req: AuthRequest, res) => {
  const validated = projectSchema.parse(req.body);
  const userId = req.userId!;

  const project = await prisma.project.create({
    data: {
      ...validated,
      ownerId: userId
    },
    include: {
      owner: {
        select: {
          id: true,
          name: true,
          email: true
        }
      }
    }
  });

  res.status(201).json(project);
});

// Update project
router.put('/:id', async (req: AuthRequest, res) => {
  const { id } = req.params;
  const userId = req.userId!;
  const validated = projectSchema.parse(req.body);

  // Check ownership
  const project = await prisma.project.findFirst({
    where: {
      id,
      ownerId: userId
    }
  });

  if (!project) {
    return res.status(404).json({ error: 'Project not found or access denied' });
  }

  const updated = await prisma.project.update({
    where: { id },
    data: validated,
    include: {
      owner: {
        select: {
          id: true,
          name: true,
          email: true
        }
      }
    }
  });

  res.json(updated);
});

// Delete project
router.delete('/:id', async (req: AuthRequest, res) => {
  const { id } = req.params;
  const userId = req.userId!;

  // Check ownership
  const project = await prisma.project.findFirst({
    where: {
      id,
      ownerId: userId
    }
  });

  if (!project) {
    return res.status(404).json({ error: 'Project not found or access denied' });
  }

  await prisma.project.delete({
    where: { id }
  });

  res.json({ message: 'Project deleted successfully' });
});

export default router;

