import React from 'react';
import { TaskCard } from "entities/task";
import { useTasks, type Filter } from "features/taskList/model/useTasks.ts";
import styles from './TaskList.module.css';

const FILTER_OPTIONS: { value: Filter; label: string }[] = [
    { value: 'all', label: 'Все' },
    { value: 'incomplete', label: 'Активные' },
    { value: 'completed', label: 'Завершенные' },
];

// ... импорты без изменений

export const TaskList: React.FC = () => {
    const { tasks, filter, setFilter, removeTask, toggleTask } = useTasks();

    return (
        <section className={styles.container}>
            {/* Блок фильтров без изменений */}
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
                        <li key={task.id}>
                            <TaskCard
                                title={task.title}
                                isCompleted={task.isCompleted}
                                onToggle={() => toggleTask(task.id)}
                                onRemove={() => removeTask(task.id)}
                            />
                        </li>
                    ))}
                </ul>
            ) : (
                <p className={styles.emptyMessage}>Задач в этой категории нет</p>
            )}
        </section>
    );
};
