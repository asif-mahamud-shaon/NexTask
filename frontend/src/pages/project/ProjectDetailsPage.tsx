import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
  Chip,
} from '@mui/material';
import { ArrowBack as ArrowBackIcon } from '@mui/icons-material';
import { useGetProjectQuery } from '../../store/api/projectApi';
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const COLORS = ['#0ea5e9', '#6366f1', '#8b5cf6', '#ec4899'];

export default function ProjectDetailsPage() {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const { data: project, isLoading } = useGetProjectQuery(projectId!);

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

  // Calculate statistics
  const totalTasks = project.tasks?.length || 0;
  const tasksByBoard = project.boards?.map((board) => ({
    name: board.name,
    count: board.tasks?.length || 0,
  })) || [];

  const tasksByPriority = project.tasks?.reduce((acc, task) => {
    acc[task.priority] = (acc[task.priority] || 0) + 1;
    return acc;
  }, {} as Record<string, number>) || {};

  const priorityData = Object.entries(tasksByPriority).map(([name, value]) => ({
    name: name.charAt(0).toUpperCase() + name.slice(1),
    value,
  }));

  const assignedTasks = project.tasks?.filter((t) => t.assigneeId) || [];
  const unassignedTasks = project.tasks?.filter((t) => !t.assigneeId) || [];

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate('/dashboard')}
          sx={{ mr: 2 }}
        >
          Back to Dashboard
        </Button>
        <Typography variant="h4" component="h1" fontWeight={700} sx={{ flexGrow: 1 }}>
          {project.name}
        </Typography>
        <Button
          variant="contained"
          onClick={() => navigate(`/projects/${projectId}/board`)}
        >
          Open Board
        </Button>
      </Box>

      {project.description && (
        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Description
            </Typography>
            <Typography variant="body1" color="text.secondary">
              {project.description}
            </Typography>
          </CardContent>
        </Card>
      )}

      {/* Statistics Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                Total Tasks
              </Typography>
              <Typography variant="h4" fontWeight={700}>
                {totalTasks}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                Boards
              </Typography>
              <Typography variant="h4" fontWeight={700}>
                {project.boards?.length || 0}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                Assigned Tasks
              </Typography>
              <Typography variant="h4" fontWeight={700}>
                {assignedTasks.length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                Unassigned Tasks
              </Typography>
              <Typography variant="h4" fontWeight={700}>
                {unassignedTasks.length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Charts */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Tasks by Board
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={tasksByBoard}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="count" fill="#0ea5e9" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Tasks by Priority
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={priorityData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {priorityData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Boards Overview */}
      <Typography variant="h5" component="h2" sx={{ mb: 2, fontWeight: 600 }}>
        Boards
      </Typography>
      <Grid container spacing={2} sx={{ mb: 4 }}>
        {project.boards?.map((board) => (
          <Grid item xs={12} sm={6} md={3} key={board.id}>
            <Card
              sx={{
                cursor: 'pointer',
                transition: 'transform 0.2s',
                '&:hover': {
                  transform: 'translateY(-4px)',
                },
              }}
              onClick={() => navigate(`/projects/${projectId}/board`)}
            >
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  {board.name}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {board.tasks?.length || 0} tasks
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Recent Tasks */}
      <Typography variant="h5" component="h2" sx={{ mb: 2, fontWeight: 600 }}>
        Recent Tasks
      </Typography>
      <Grid container spacing={2}>
        {project.tasks?.slice(0, 6).map((task) => (
          <Grid item xs={12} sm={6} md={4} key={task.id}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 1 }}>
                  <Typography variant="h6" component="h3" fontWeight={600}>
                    {task.title}
                  </Typography>
                  <Chip
                    label={task.priority}
                    size="small"
                    color={
                      task.priority === 'urgent'
                        ? 'error'
                        : task.priority === 'high'
                        ? 'warning'
                        : task.priority === 'medium'
                        ? 'info'
                        : 'default'
                    }
                  />
                </Box>
                {task.description && (
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    {task.description}
                  </Typography>
                )}
                {task.assignee && (
                  <Typography variant="body2" color="text.secondary">
                    Assigned to: {task.assignee.name}
                  </Typography>
                )}
                {task.dueDate && (
                  <Typography variant="body2" color="text.secondary">
                    Due: {new Date(task.dueDate).toLocaleDateString()}
                  </Typography>
                )}
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}


