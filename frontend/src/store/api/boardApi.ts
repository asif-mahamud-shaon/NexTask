import { api } from './api';
import { Board } from './projectApi';

export interface CreateBoardRequest {
  name: string;
  position?: number;
}

export interface UpdateBoardRequest {
  id: string;
  name: string;
  position?: number;
}

export interface ReorderBoardsRequest {
  boardIds: string[];
}

export const boardApi = api.injectEndpoints({
  endpoints: (builder) => ({
    createBoard: builder.mutation<Board, { projectId: string; data: CreateBoardRequest }>({
      query: ({ projectId, data }) => ({
        url: `/boards/projects/${projectId}`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Project', 'Board'],
    }),
    updateBoard: builder.mutation<Board, UpdateBoardRequest>({
      query: ({ id, ...body }) => ({
        url: `/boards/${id}`,
        method: 'PUT',
        body,
      }),
      invalidatesTags: ['Project', 'Board'],
    }),
    deleteBoard: builder.mutation<void, string>({
      query: (id) => ({
        url: `/boards/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Project', 'Board'],
    }),
    reorderBoards: builder.mutation<void, ReorderBoardsRequest>({
      query: (body) => ({
        url: '/boards/reorder',
        method: 'PATCH',
        body,
      }),
      invalidatesTags: ['Project', 'Board'],
    }),
  }),
});

export const {
  useCreateBoardMutation,
  useUpdateBoardMutation,
  useDeleteBoardMutation,
  useReorderBoardsMutation,
} = boardApi;


