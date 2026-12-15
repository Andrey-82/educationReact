import React, { memo, useCallback } from 'react';
import { TaskCard } from "entities/task";
import { useTasks, type Filter } from "features/taskList/model/useTasks.ts";
import styles from './TaskList.module.css';

const FILTER_OPTIONS: { value: Filter; label: string }[] = [
    { value: 'all', label: 'Все' },
    { value: 'incomplete', label: 'Активные' },
    { value: 'completed', label: 'Завершенные' },
];

interface TaskListItemProps {
    id: string;
    title: string;
    isCompleted: boolean;
    onToggle: (id: string) => void;
    onRemove: (id: string) => void;
}

const TaskListItem = memo<TaskListItemProps>(({ id, title, isCompleted, onToggle, onRemove }) => {
    const handleToggle = useCallback(() => {
        onToggle(id);
    }, [id, onToggle]);

    const handleRemove = useCallback(() => {
        onRemove(id);
    }, [id, onRemove]);

    return (
        <li>
            <TaskCard
                title={title}
                isCompleted={isCompleted}
                onToggle={handleToggle}
                onRemove={handleRemove}
            />
        </li>
    );
});

TaskListItem.displayName = 'TaskListItem';

export const TaskList: React.FC = () => {
    const { tasks, filter, setFilter, removeTask, toggleTask } = useTasks();

    return (
        <section className={styles.container}>
            <div className={styles.filters} role="group" aria-label="Фильтр задач">
                {FILTER_OPTIONS.map(({ value, label }) => {
                    const isActive = filter === value;
                    return (
                        <button
                            key={value}
                            type="button"
                            className={
                                isActive
                                    ? `${styles.filterButton} ${styles.activeFilter}`
                                    : styles.filterButton
                            }
                            onClick={() => setFilter(value)}
                            aria-pressed={isActive}
                        >
                            {label}
                        </button>
                    );
                })}
            </div>

            {tasks.length > 0 ? (
                <ul className={styles.list}>
                    {tasks.map((task) => (
                        <TaskListItem
                            key={task.id}
                            id={task.id}
                            title={task.title}
                            isCompleted={task.isCompleted}
                            onToggle={toggleTask}
                            onRemove={removeTask}
                        />
                    ))}
                </ul>
            ) : (
                <p className={styles.emptyMessage}>Задач в этой категории нет</p>
            )}
        </section>
    );
};
