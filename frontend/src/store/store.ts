import { configureStore } from '@reduxjs/toolkit';
import { api } from './api/api';
import authReducer from './slices/authSlice';
import projectReducer from './slices/projectSlice';
import boardReducer from './slices/boardSlice';
import taskReducer from './slices/taskSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    project: projectReducer,
    board: boardReducer,
    task: taskReducer,
    [api.reducerPath]: api.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(api.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;


