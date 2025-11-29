import { api } from './api';
import { Task } from './projectApi';

export interface CreateTaskRequest {
  title: string;
  description?: string;
  priority?: 'low' | 'medium' | 'high' | 'urgent';
  dueDate?: string;
  assigneeId?: string;
}

export interface UpdateTaskRequest {
  id: string;
  title?: string;
  description?: string;
  priority?: 'low' | 'medium' | 'high' | 'urgent';
  dueDate?: string;
  assigneeId?: string;
}

export interface ReorderTaskRequest {
  taskId: string;
  sourceBoardId: string;
  destinationBoardId: string;
  sourceIndex: number;
  destinationIndex: number;
}

export interface AssignTaskRequest {
  taskId: string;
  assigneeId: string | null;
}

export const taskApi = api.injectEndpoints({
  endpoints: (builder) => ({
    createTask: builder.mutation<Task, { boardId: string; data: CreateTaskRequest }>({
      query: ({ boardId, data }) => ({
        url: `/tasks/boards/${boardId}`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Project', 'Task'],
    }),
    updateTask: builder.mutation<Task, UpdateTaskRequest>({
      query: ({ id, ...body }) => ({
        url: `/tasks/${id}`,
        method: 'PUT',
        body,
      }),
      invalidatesTags: ['Project', 'Task'],
    }),
    deleteTask: builder.mutation<void, string>({
      query: (id) => ({
        url: `/tasks/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Project', 'Task'],
    }),
    reorderTask: builder.mutation<Task, ReorderTaskRequest>({
      query: (body) => ({
        url: '/tasks/reorder',
        method: 'PATCH',
        body,
      }),
      invalidatesTags: ['Project', 'Task'],
    }),
    assignTask: builder.mutation<Task, AssignTaskRequest>({
      query: ({ taskId, assigneeId }) => ({
        url: `/tasks/${taskId}/assign`,
        method: 'PATCH',
        body: { assigneeId },
      }),
      invalidatesTags: ['Project', 'Task'],
    }),
  }),
});

export const {
  useCreateTaskMutation,
  useUpdateTaskMutation,
  useDeleteTaskMutation,
  useReorderTaskMutation,
  useAssignTaskMutation,
} = taskApi;


