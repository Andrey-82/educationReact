import { baseApi } from 'shared/api';
import type { Task } from '../model/types';

interface TodoDto {
    userId: number;
    id: number;
    title: string;
    completed: boolean;
}

export const tasksApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        getTasks: build.query<Task[], void>({
            query: () => 'todos',
            transformResponse: (response: TodoDto[]) =>
                response.map((todo) => ({
                    id: String(todo.id),
                    title: todo.title,
                    isCompleted: todo.completed,
                })),
            providesTags: ['Tasks'],
        }),
    }),
    overrideExisting: false,
});

export const { useGetTasksQuery } = tasksApi;
