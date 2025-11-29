import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  IconButton,
  Avatar,
} from '@mui/material';
import {
  Delete as DeleteIcon,
  DragIndicator as DragIcon,
} from '@mui/icons-material';
import { format } from 'date-fns';
import { Task } from '../../store/api/projectApi';

interface TaskCardProps {
  task: Task;
  onClick: () => void;
  onDelete: () => void;
  dragHandleProps?: any;
}

export default function TaskCard({
  task,
  onClick,
  onDelete,
  dragHandleProps,
}: TaskCardProps) {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return 'error';
      case 'high':
        return 'warning';
      case 'medium':
        return 'info';
      default:
        return 'default';
    }
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDelete();
  };

  return (
    <Card
      sx={{
        cursor: 'pointer',
        transition: 'all 0.2s',
        '&:hover': {
          boxShadow: 4,
          transform: 'translateY(-2px)',
        },
        mb: 1,
      }}
      onClick={onClick}
    >
      <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 1 }}>
          <Typography variant="subtitle1" fontWeight={600} sx={{ flex: 1 }}>
            {task.title}
          </Typography>
          <Box sx={{ display: 'flex', gap: 0.5 }}>
            {dragHandleProps && (
              <IconButton
                size="small"
                {...dragHandleProps}
                sx={{ cursor: 'grab', p: 0.5 }}
                onClick={(e) => e.stopPropagation()}
              >
                <DragIcon fontSize="small" />
              </IconButton>
            )}
            <IconButton
              size="small"
              onClick={handleDelete}
              sx={{ color: 'error.main', p: 0.5 }}
            >
              <DeleteIcon fontSize="small" />
            </IconButton>
          </Box>
        </Box>

        {task.description && (
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              mb: 1,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
            }}
          >
            {task.description}
          </Typography>
        )}

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 1.5 }}>
          <Chip
            label={task.priority}
            size="small"
            color={getPriorityColor(task.priority) as any}
            sx={{ height: 20, fontSize: '0.7rem' }}
          />
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {task.assignee && (
              <Avatar
                sx={{
                  width: 24,
                  height: 24,
                  bgcolor: 'primary.main',
                  fontSize: '0.7rem',
                }}
                title={task.assignee.name}
              >
                {task.assignee.name.charAt(0).toUpperCase()}
              </Avatar>
            )}
            {task.dueDate && (
              <Typography variant="caption" color="text.secondary">
                {format(new Date(task.dueDate), 'MMM d')}
              </Typography>
            )}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}


