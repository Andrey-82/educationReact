import { useState, useMemo, useCallback, useEffect } from 'react';
import { type Task, useGetTasksQuery } from 'entities/task';

export type Filter = 'all' | 'completed' | 'incomplete';

export function useTasks() {
    const { data: fetchedTasks, isLoading, isError, error } = useGetTasksQuery();

    const [allTasks, setAllTasks] = useState<Task[]>([]);
    const [filter, setFilter] = useState<Filter>('all');

    useEffect(() => {
        if (fetchedTasks) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setAllTasks(fetchedTasks);
        }
    }, [fetchedTasks]);

    const filteredTasks = useMemo(() => {
        switch (filter) {
            case 'completed':
                return allTasks.filter((task) => task.isCompleted);
            case 'incomplete':
                return allTasks.filter((task) => !task.isCompleted);
            case 'all':
            default:
                return allTasks;
        }
    }, [allTasks, filter]);

    const removeTask = useCallback((id: Task['id']) => {
        setAllTasks((prev) => prev.filter((task) => task.id !== id));
    }, []);

    const toggleTask = useCallback((id: Task['id']) => {
        setAllTasks((prev) =>
            prev.map((task) =>
                task.id === id ? { ...task, isCompleted: !task.isCompleted } : task
            )
        );
    }, []);

    return {
        tasks: filteredTasks,
        isLoading,
        isError,
        error,
        filter,
        setFilter,
        removeTask,
        toggleTask,
    };
}
