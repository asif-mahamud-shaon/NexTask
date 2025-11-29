import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Button,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
} from '@mui/material';
import {
  ArrowBack as ArrowBackIcon,
  Add as AddIcon,
  Delete as DeleteIcon,
} from '@mui/icons-material';
import { useGetProjectQuery } from '../../store/api/projectApi';
import { useCreateBoardMutation, useDeleteBoardMutation } from '../../store/api/boardApi';
import { useCreateTaskMutation, useDeleteTaskMutation } from '../../store/api/taskApi';
import KanbanBoard from '../../components/kanban/KanbanBoard';
import TaskModal from '../../components/kanban/TaskModal';

export default function KanbanBoardPage() {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const { data: project, isLoading } = useGetProjectQuery(projectId!);
  const [createBoard] = useCreateBoardMutation();
  const [deleteBoard] = useDeleteBoardMutation();
  const [createTask] = useCreateTaskMutation();
  const [deleteTask] = useDeleteTaskMutation();

  const [boardDialogOpen, setBoardDialogOpen] = useState(false);
  const [taskDialogOpen, setTaskDialogOpen] = useState(false);
  const [selectedBoardId, setSelectedBoardId] = useState<string | null>(null);
  const [selectedTask, setSelectedTask] = useState<any>(null);
  const [newBoardName, setNewBoardName] = useState('');

  const handleCreateBoard = async () => {
    if (!newBoardName.trim() || !projectId) return;
    try {
      await createBoard({
        projectId,
        data: { name: newBoardName },
      }).unwrap();
      setNewBoardName('');
      setBoardDialogOpen(false);
    } catch (error) {
      console.error('Failed to create board:', error);
    }
  };

  const handleDeleteBoard = async (boardId: string) => {
    if (window.confirm('Are you sure you want to delete this board? All tasks will be deleted.')) {
      try {
        await deleteBoard(boardId).unwrap();
      } catch (error) {
        console.error('Failed to delete board:', error);
      }
    }
  };

  const handleCreateTask = async (boardId: string) => {
    setSelectedBoardId(boardId);
    setSelectedTask(null);
    setTaskDialogOpen(true);
  };

  const handleEditTask = (task: any) => {
    setSelectedTask(task);
    setSelectedBoardId(null);
    setTaskDialogOpen(true);
  };

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
        <Typography>Loading...</Typography>
      </Box>
    );
  }

  if (!project) {
    return (
      <Box>
        <Typography variant="h5" color="error">
          Project not found
        </Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <IconButton onClick={() => navigate(`/projects/${projectId}`)} sx={{ mr: 1 }}>
            <ArrowBackIcon />
          </IconButton>
          <Typography variant="h4" component="h1" fontWeight={700}>
            {project.name}
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setBoardDialogOpen(true)}
        >
          Add Board
        </Button>
      </Box>

      <KanbanBoard
        boards={project.boards || []}
        onTaskClick={handleEditTask}
        onCreateTask={handleCreateTask}
        onDeleteTask={async (taskId) => {
          if (window.confirm('Are you sure you want to delete this task?')) {
            try {
              await deleteTask(taskId).unwrap();
            } catch (error) {
              console.error('Failed to delete task:', error);
            }
          }
        }}
        onDeleteBoard={handleDeleteBoard}
      />

      {/* Create Board Dialog */}
      <Dialog open={boardDialogOpen} onClose={() => setBoardDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Create New Board</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Board Name"
            fullWidth
            variant="outlined"
            value={newBoardName}
            onChange={(e) => setNewBoardName(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                handleCreateBoard();
              }
            }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setBoardDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleCreateBoard} variant="contained" disabled={!newBoardName.trim()}>
            Create
          </Button>
        </DialogActions>
      </Dialog>

      {/* Task Modal */}
      <TaskModal
        open={taskDialogOpen}
        onClose={() => {
          setTaskDialogOpen(false);
          setSelectedTask(null);
          setSelectedBoardId(null);
        }}
        task={selectedTask}
        boardId={selectedBoardId || selectedTask?.boardId}
        projectId={projectId!}
        boards={project.boards || []}
      />
    </Box>
  );
}


