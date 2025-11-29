import express from 'express';
import { AuthRequest } from '../middleware/auth';
import { taskSchema, reorderTaskSchema } from '../utils/validation';
import prisma from '../config/database';

const router = express.Router();

// Create task
router.post('/boards/:boardId', async (req: AuthRequest, res) => {
  const { boardId } = req.params;
  const userId = req.userId!;
  const validated = taskSchema.parse(req.body);

  // Check board access
  const board = await prisma.board.findFirst({
    where: {
      id: boardId,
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
    },
    include: {
      project: true
    }
  });

  if (!board) {
    return res.status(404).json({ error: 'Board not found or access denied' });
  }

  // Get max position
  const maxPosition = await prisma.task.findFirst({
    where: { boardId },
    orderBy: { position: 'desc' },
    select: { position: true }
  });

  const position = maxPosition ? maxPosition.position + 1 : 0;

  const task = await prisma.task.create({
    data: {
      ...validated,
      projectId: board.projectId,
      boardId,
      position,
      dueDate: validated.dueDate ? new Date(validated.dueDate) : null
    },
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
      },
      project: {
        select: {
          id: true,
          name: true
        }
      }
    }
  });

  res.status(201).json(task);
});

// Update task
router.put('/:id', async (req: AuthRequest, res) => {
  const { id } = req.params;
  const userId = req.userId!;
  const validated = taskSchema.parse(req.body);

  // Check access
  const task = await prisma.task.findFirst({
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

  if (!task) {
    return res.status(404).json({ error: 'Task not found or access denied' });
  }

  const updated = await prisma.task.update({
    where: { id },
    data: {
      ...validated,
      dueDate: validated.dueDate ? new Date(validated.dueDate) : undefined
    },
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
      },
      project: {
        select: {
          id: true,
          name: true
        }
      }
    }
  });

  res.json(updated);
});

// Delete task
router.delete('/:id', async (req: AuthRequest, res) => {
  const { id } = req.params;
  const userId = req.userId!;

  // Check access
  const task = await prisma.task.findFirst({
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

  if (!task) {
    return res.status(404).json({ error: 'Task not found or access denied' });
  }

  await prisma.task.delete({
    where: { id }
  });

  res.json({ message: 'Task deleted successfully' });
});

// Reorder task (drag and drop)
router.patch('/reorder', async (req: AuthRequest, res) => {
  const userId = req.userId!;
  const validated = reorderTaskSchema.parse(req.body);
  const { taskId, sourceBoardId, destinationBoardId, sourceIndex, destinationIndex } = validated;

  // Check access
  const task = await prisma.task.findFirst({
    where: {
      id: taskId,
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

  if (!task) {
    return res.status(404).json({ error: 'Task not found or access denied' });
  }

  // If moving within same board
  if (sourceBoardId === destinationBoardId) {
    const tasks = await prisma.task.findMany({
      where: { boardId: sourceBoardId },
      orderBy: { position: 'asc' }
    });

    // Remove task from array
    const [movedTask] = tasks.splice(sourceIndex, 1);
    // Insert at new position
    tasks.splice(destinationIndex, 0, movedTask);

    // Update positions
    await Promise.all(
      tasks.map((t, index) =>
        prisma.task.update({
          where: { id: t.id },
          data: { position: index }
        })
      )
    );
  } else {
    // Moving between boards
    const sourceTasks = await prisma.task.findMany({
      where: { boardId: sourceBoardId },
      orderBy: { position: 'asc' }
    });

    const destinationTasks = await prisma.task.findMany({
      where: { boardId: destinationBoardId },
      orderBy: { position: 'asc' }
    });

    // Remove from source
    const [movedTask] = sourceTasks.splice(sourceIndex, 1);
    // Add to destination
    destinationTasks.splice(destinationIndex, 0, movedTask);

    // Update source board positions
    await Promise.all(
      sourceTasks.map((t, index) =>
        prisma.task.update({
          where: { id: t.id },
          data: { position: index }
        })
      )
    );

    // Update destination board positions and boardId
    await Promise.all(
      destinationTasks.map((t, index) =>
        prisma.task.update({
          where: { id: t.id },
          data: {
            position: index,
            boardId: t.id === movedTask.id ? destinationBoardId : undefined
          }
        })
      )
    );
  }

  // Return updated task
  const updatedTask = await prisma.task.findUnique({
    where: { id: taskId },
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
      },
      project: {
        select: {
          id: true,
          name: true
        }
      }
    }
  });

  res.json(updatedTask);
});

// Assign task
router.patch('/:id/assign', async (req: AuthRequest, res) => {
  const { id } = req.params;
  const userId = req.userId!;
  const { assigneeId } = req.body;

  // Check access
  const task = await prisma.task.findFirst({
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

  if (!task) {
    return res.status(404).json({ error: 'Task not found or access denied' });
  }

  // Verify assignee exists if provided
  if (assigneeId) {
    const assignee = await prisma.user.findUnique({
      where: { id: assigneeId }
    });

    if (!assignee) {
      return res.status(404).json({ error: 'Assignee not found' });
    }
  }

  const updated = await prisma.task.update({
    where: { id },
    data: { assigneeId: assigneeId || null },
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
      },
      project: {
        select: {
          id: true,
          name: true
        }
      }
    }
  });

  res.json(updated);
});

export default router;

