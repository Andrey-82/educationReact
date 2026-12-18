import { useState, useMemo, useCallback } from 'react';
import type { Task } from 'entities/task/model/types';

export type Filter = 'all' | 'completed' | 'incomplete';

const DEFAULT_TASKS: Task[] = [
    { id: '1', title: 'Сверстать презентационный компонент TaskCard', isCompleted: true },
    { id: '2', title: 'Реализовать кастомный хук useTasks', isCompleted: true },
    { id: '3', title: 'Добавить фильтрацию и удаление в TaskList', isCompleted: false },
];

export function useTasks(initial: Task[] = DEFAULT_TASKS): {
    tasks: Task[];
    filter: Filter;
    setFilter: (f: Filter) => void;
    removeTask: (id: string) => void;
    toggleTask: (id: string) => void;
} {
    const [allTasks, setAllTasks] = useState<Task[]>(initial);
    const [filter, setFilter] = useState<Filter>('all');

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

    const removeTask = useCallback((id: string) => {
        setAllTasks((prev) => prev.filter((task) => task.id !== id));
    }, []);

    const toggleTask = useCallback((id: string) => {
        setAllTasks((prev) =>
            prev.map((task) =>
                task.id === id ? { ...task, isCompleted: !task.isCompleted } : task
            )
        );
    }, []);

    return {
        tasks: filteredTasks,
        filter,
        setFilter,
        removeTask,
        toggleTask,
    };
}
