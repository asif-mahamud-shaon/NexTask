import express from 'express';
import { AuthRequest } from '../middleware/auth';
import { boardSchema } from '../utils/validation';
import prisma from '../config/database';

const router = express.Router();

// Create board
router.post('/projects/:projectId', async (req: AuthRequest, res) => {
  const { projectId } = req.params;
  const userId = req.userId!;
  const validated = boardSchema.parse(req.body);

  // Check project access
  const project = await prisma.project.findFirst({
    where: {
      id: projectId,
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
    }
  });

  if (!project) {
    return res.status(404).json({ error: 'Project not found or access denied' });
  }

  // Get max position
  const maxPosition = await prisma.board.findFirst({
    where: { projectId },
    orderBy: { position: 'desc' },
    select: { position: true }
  });

  const position = validated.position ?? (maxPosition ? maxPosition.position + 1 : 0);

  const board = await prisma.board.create({
    data: {
      ...validated,
      projectId,
      position
    },
    include: {
      project: {
        select: {
          id: true,
          name: true
        }
      },
      tasks: {
        orderBy: { position: 'asc' }
      }
    }
  });

  res.status(201).json(board);
});

// Update board
router.put('/:id', async (req: AuthRequest, res) => {
  const { id } = req.params;
  const userId = req.userId!;
  const validated = boardSchema.parse(req.body);

  // Check access through project
  const board = await prisma.board.findFirst({
    where: {
      id,
      project: {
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
      }
    }
  });

  if (!board) {
    return res.status(404).json({ error: 'Board not found or access denied' });
  }

  const updated = await prisma.board.update({
    where: { id },
    data: validated,
    include: {
      project: {
        select: {
          id: true,
          name: true
        }
      },
      tasks: {
        orderBy: { position: 'asc' }
      }
    }
  });

  res.json(updated);
});

// Delete board
router.delete('/:id', async (req: AuthRequest, res) => {
  const { id } = req.params;
  const userId = req.userId!;

  // Check access through project
  const board = await prisma.board.findFirst({
    where: {
      id,
      project: {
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
      }
    }
  });

  if (!board) {
    return res.status(404).json({ error: 'Board not found or access denied' });
  }

  await prisma.board.delete({
    where: { id }
  });

  res.json({ message: 'Board deleted successfully' });
});

// Reorder boards
router.patch('/reorder', async (req: AuthRequest, res) => {
  const { boardIds } = req.body;
  const userId = req.userId!;

  if (!Array.isArray(boardIds)) {
    return res.status(400).json({ error: 'boardIds must be an array' });
  }

  // Verify all boards belong to projects user has access to
  const boards = await prisma.board.findMany({
    where: {
      id: { in: boardIds },
      project: {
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
      }
    }
  });

  if (boards.length !== boardIds.length) {
    return res.status(403).json({ error: 'Some boards not found or access denied' });
  }

  // Update positions
  await Promise.all(
    boardIds.map((boardId: string, index: number) =>
      prisma.board.update({
        where: { id: boardId },
        data: { position: index }
      })
    )
  );

  res.json({ message: 'Boards reordered successfully' });
});

export default router;

