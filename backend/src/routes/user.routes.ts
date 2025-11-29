import express from 'express';
import { AuthRequest } from '../middleware/auth';
import prisma from '../config/database';

const router = express.Router();

// Get all users (for task assignment)
router.get('/', async (req: AuthRequest, res) => {
  const users = await prisma.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      role: true
    },
    orderBy: {
      name: 'asc'
    }
  });

  res.json(users);
});

export default router;

