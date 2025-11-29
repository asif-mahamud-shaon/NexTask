import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Box,
  Typography,
} from '@mui/material';
import { useUpdateTaskMutation, useCreateTaskMutation } from '../../store/api/taskApi';
import { useGetUsersQuery } from '../../store/api/userApi';
import { Board, Task } from '../../store/api/projectApi';

interface TaskModalProps {
  open: boolean;
  onClose: () => void;
  task?: Task | null;
  boardId?: string | null;
  projectId: string;
  boards: Board[];
}

export default function TaskModal({
  open,
  onClose,
  task,
  boardId,
  projectId,
  boards,
}: TaskModalProps) {
  const [updateTask, { isLoading: isUpdating }] = useUpdateTaskMutation();
  const [createTask, { isLoading: isCreating }] = useCreateTaskMutation();
  const { data: users = [] } = useGetUsersQuery();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium' as 'low' | 'medium' | 'high' | 'urgent',
    dueDate: '',
    assigneeId: '',
    boardId: '',
  });

  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title,
        description: task.description || '',
        priority: task.priority,
        dueDate: task.dueDate ? new Date(task.dueDate).toISOString().split('T')[0] : '',
        assigneeId: task.assigneeId || '',
        boardId: task.boardId,
      });
    } else if (boardId) {
      setFormData({
        title: '',
        description: '',
        priority: 'medium',
        dueDate: '',
        assigneeId: '',
        boardId,
      });
    }
  }, [task, boardId]);

  const handleSubmit = async () => {
    try {
      if (task) {
        await updateTask({
          id: task.id,
          ...formData,
          dueDate: formData.dueDate || undefined,
          assigneeId: formData.assigneeId || undefined,
        }).unwrap();
      } else if (formData.boardId) {
        await createTask({
          boardId: formData.boardId,
          data: {
            title: formData.title,
            description: formData.description || undefined,
            priority: formData.priority,
            dueDate: formData.dueDate || undefined,
            assigneeId: formData.assigneeId || undefined,
          },
        }).unwrap();
      }
      onClose();
    } catch (error) {
      console.error('Failed to save task:', error);
    }
  };

  const isLoading = isUpdating || isCreating;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>{task ? 'Edit Task' : 'Create Task'}</DialogTitle>
      <DialogContent>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
          <TextField
            label="Title"
            fullWidth
            required
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          />
          <TextField
            label="Description"
            fullWidth
            multiline
            rows={3}
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />
          <FormControl fullWidth>
            <InputLabel>Priority</InputLabel>
            <Select
              value={formData.priority}
              label="Priority"
              onChange={(e) =>
                setFormData({
                  ...formData,
                  priority: e.target.value as 'low' | 'medium' | 'high' | 'urgent',
                })
              }
            >
              <MenuItem value="low">Low</MenuItem>
              <MenuItem value="medium">Medium</MenuItem>
              <MenuItem value="high">High</MenuItem>
              <MenuItem value="urgent">Urgent</MenuItem>
            </Select>
          </FormControl>
          {!task && (
            <FormControl fullWidth>
              <InputLabel>Board</InputLabel>
              <Select
                value={formData.boardId}
                label="Board"
                onChange={(e) => setFormData({ ...formData, boardId: e.target.value })}
                required
              >
                {boards.map((board) => (
                  <MenuItem key={board.id} value={board.id}>
                    {board.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          )}
          <TextField
            label="Due Date"
            type="date"
            fullWidth
            InputLabelProps={{ shrink: true }}
            value={formData.dueDate}
            onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
          />
          <FormControl fullWidth>
            <InputLabel>Assignee</InputLabel>
            <Select
              value={formData.assigneeId}
              label="Assignee"
              onChange={(e) => setFormData({ ...formData, assigneeId: e.target.value })}
            >
              <MenuItem value="">Unassigned</MenuItem>
              {users.map((user) => (
                <MenuItem key={user.id} value={user.id}>
                  {user.name} ({user.email})
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={!formData.title || (!task && !formData.boardId) || isLoading}
        >
          {isLoading ? 'Saving...' : task ? 'Update' : 'Create'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

