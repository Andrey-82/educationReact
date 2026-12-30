import { useRef, type FocusEvent } from "react";
import styles from "./RefExamples.module.css";

export const FocusTracker = () => {
    const firstInputRef = useRef<HTMLInputElement | null>(null);
    const secondInputRef = useRef<HTMLInputElement | null>(null);
    const focusTransitionsCountRef = useRef<number>(0);

    const handleFocusFirst = () => {
        firstInputRef.current?.focus();
    };

    const handleFocus = (event: FocusEvent<HTMLInputElement>) => {
        const prevFocused = event.relatedTarget;

        if (
            prevFocused === firstInputRef.current ||
            prevFocused === secondInputRef.current
        ) {
            focusTransitionsCountRef.current += 1;
            console.log(
                `Переход фокуса между полями: ${focusTransitionsCountRef.current}`
            );
        }
    };

    return (
        <div className={styles.container}>
            <input
                ref={firstInputRef}
                type="text"
                className={styles.input}
                placeholder="Первое поле"
                onFocus={handleFocus}
            />

            <input
                ref={secondInputRef}
                type="text"
                className={styles.input}
                placeholder="Второе поле"
                onFocus={handleFocus}
            />

            <button
                type="button"
                className={styles.button}
                onClick={handleFocusFirst}
            >
                Сфокусировать на первом
            </button>
        </div>
    );
};