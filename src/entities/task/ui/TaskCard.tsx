import React from 'react';
import styles from './TaskCard.module.css';

export interface TaskCardProps {
    title: string;
    isCompleted: boolean;
    onToggle?: () => void;
    onRemove?: () => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({
                                                      title,
                                                      isCompleted,
                                                      onToggle,
                                                      onRemove,
                                                  }) => {
    const cardClassName = isCompleted
        ? `${styles.card} ${styles.completed}`
        : styles.card;

    return (
        <article className={cardClassName}>
            <label className={styles.toggleArea}>
                <input
                    type="checkbox"
                    className={styles.checkbox}
                    checked={isCompleted}
                    onChange={onToggle}
                    disabled={!onToggle}
                />
                <span className={styles.statusBadge} aria-hidden="true">
          {isCompleted ? '✓' : ''}
        </span>
                <span className={styles.title}>{title}</span>
            </label>

            {onRemove && (
                <button
                    type="button"
                    className={styles.deleteButton}
                    onClick={onRemove}
                    aria-label={`Удалить задачу "${title}"`}
                >
                    ✕
                </button>
            )}
        </article>
    );
};
