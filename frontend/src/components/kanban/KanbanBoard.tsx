import { useState } from 'react';
import {
  DndContext,
  DragOverlay,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
  DragStartEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import {
  Box,
  Paper,
  Typography,
  IconButton,
  Button,
} from '@mui/material';
import {
  Add as AddIcon,
  Delete as DeleteIcon,
  DragIndicator as DragIcon,
} from '@mui/icons-material';
import TaskCard from './TaskCard';
import { useReorderTaskMutation } from '../../store/api/taskApi';
import { Board, Task } from '../../store/api/projectApi';

interface KanbanBoardProps {
  boards: Board[];
  onTaskClick: (task: Task) => void;
  onCreateTask: (boardId: string) => void;
  onDeleteTask: (taskId: string) => void;
  onDeleteBoard: (boardId: string) => void;
}

export default function KanbanBoard({
  boards,
  onTaskClick,
  onCreateTask,
  onDeleteTask,
  onDeleteBoard,
}: KanbanBoardProps) {
  const [reorderTask] = useReorderTaskMutation();
  const [activeId, setActiveId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveId(null);

    if (!over || active.id === over.id) {
      return;
    }

    const taskId = active.id as string;
    const sourceBoardId = active.data.current?.boardId as string;
    const destinationBoardId = over.data.current?.boardId || sourceBoardId;

    // Find source and destination boards
    const sourceBoard = boards.find((b) => b.id === sourceBoardId);
    const destinationBoard = boards.find((b) => b.id === destinationBoardId);

    if (!sourceBoard || !destinationBoard) return;

    // Find task in source board
    const sourceTasks = sourceBoard.tasks || [];
    const sourceIndex = sourceTasks.findIndex((t) => t.id === taskId);

    if (sourceIndex === -1) return;

    // Calculate destination index
    let destinationIndex: number;
    if (sourceBoardId === destinationBoardId) {
      // Moving within same board
      const destinationTasks = [...sourceTasks];
      const [movedTask] = destinationTasks.splice(sourceIndex, 1);
      const overIndex = destinationTasks.findIndex((t) => t.id === over.id);
      destinationIndex = overIndex >= 0 ? overIndex : destinationTasks.length;
    } else {
      // Moving between boards
      const destinationTasks = destinationBoard.tasks || [];
      const overIndex = destinationTasks.findIndex((t) => t.id === over.id);
      destinationIndex = overIndex >= 0 ? overIndex : destinationTasks.length;
    }

    try {
      await reorderTask({
        taskId,
        sourceBoardId,
        destinationBoardId,
        sourceIndex,
        destinationIndex,
      }).unwrap();
    } catch (error) {
      console.error('Failed to reorder task:', error);
    }
  };

  const activeTask = boards
    .flatMap((b) => b.tasks || [])
    .find((t) => t.id === activeId);

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <Box
        sx={{
          display: 'flex',
          gap: 2,
          overflowX: 'auto',
          pb: 2,
          minHeight: '600px',
        }}
      >
        {boards.map((board) => (
          <BoardColumn
            key={board.id}
            board={board}
            onTaskClick={onTaskClick}
            onCreateTask={onCreateTask}
            onDeleteTask={onDeleteTask}
            onDeleteBoard={onDeleteBoard}
          />
        ))}
      </Box>
      <DragOverlay>
        {activeTask ? (
          <Box sx={{ opacity: 0.8, transform: 'rotate(5deg)' }}>
            <TaskCard task={activeTask} />
          </Box>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}

interface BoardColumnProps {
  board: Board;
  onTaskClick: (task: Task) => void;
  onCreateTask: (boardId: string) => void;
  onDeleteTask: (taskId: string) => void;
  onDeleteBoard: (boardId: string) => void;
}

function BoardColumn({
  board,
  onTaskClick,
  onCreateTask,
  onDeleteTask,
  onDeleteBoard,
}: BoardColumnProps) {
  const tasks = board.tasks || [];
  const taskIds = tasks.map((t) => t.id);

  return (
    <Paper
      sx={{
        minWidth: 300,
        maxWidth: 300,
        bgcolor: '#f9fafb',
        p: 2,
        display: 'flex',
        flexDirection: 'column',
        height: 'fit-content',
        maxHeight: 'calc(100vh - 200px)',
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h6" fontWeight={600}>
          {board.name}
        </Typography>
        <Box>
          <IconButton
            size="small"
            onClick={() => onCreateTask(board.id)}
            sx={{ mr: 0.5 }}
          >
            <AddIcon fontSize="small" />
          </IconButton>
          <IconButton
            size="small"
            onClick={() => onDeleteBoard(board.id)}
            sx={{ color: 'error.main' }}
          >
            <DeleteIcon fontSize="small" />
          </IconButton>
        </Box>
      </Box>

      <Box
        sx={{
          flex: 1,
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: 1,
        }}
      >
        <SortableContext items={taskIds} strategy={verticalListSortingStrategy}>
          {tasks.map((task) => (
            <SortableTaskCard
              key={task.id}
              task={task}
              onClick={() => onTaskClick(task)}
              onDelete={() => onDeleteTask(task.id)}
            />
          ))}
        </SortableContext>
        {tasks.length === 0 && (
          <Box
            sx={{
              p: 3,
              textAlign: 'center',
              color: 'text.secondary',
              border: '2px dashed #e5e7eb',
              borderRadius: 2,
            }}
          >
            <Typography variant="body2">No tasks</Typography>
            <Button
              size="small"
              startIcon={<AddIcon />}
              onClick={() => onCreateTask(board.id)}
              sx={{ mt: 1 }}
            >
              Add Task
            </Button>
          </Box>
        )}
      </Box>
    </Paper>
  );
}

interface SortableTaskCardProps {
  task: Task;
  onClick: () => void;
  onDelete: () => void;
}

function SortableTaskCard({ task, onClick, onDelete }: SortableTaskCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: task.id,
    data: {
      boardId: task.boardId,
    },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div ref={setNodeRef} style={style}>
      <TaskCard
        task={task}
        onClick={onClick}
        onDelete={onDelete}
        dragHandleProps={{ ...attributes, ...listeners }}
      />
    </div>
  );
}


