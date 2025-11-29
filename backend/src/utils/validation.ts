import { z } from 'zod';

export const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters')
});

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required')
});

export const projectSchema = z.object({
  name: z.string().min(1, 'Project name is required'),
  description: z.string().optional()
});

export const boardSchema = z.object({
  name: z.string().min(1, 'Board name is required'),
  position: z.number().int().optional()
});

export const taskSchema = z.object({
  title: z.string().min(1, 'Task title is required'),
  description: z.string().optional(),
  priority: z.enum(['low', 'medium', 'high', 'urgent']).optional(),
  dueDate: z.string().datetime().optional().nullable(),
  assigneeId: z.string().uuid().optional().nullable()
});

export const reorderTaskSchema = z.object({
  taskId: z.string().uuid(),
  sourceBoardId: z.string().uuid(),
  destinationBoardId: z.string().uuid(),
  sourceIndex: z.number().int(),
  destinationIndex: z.number().int()
});


