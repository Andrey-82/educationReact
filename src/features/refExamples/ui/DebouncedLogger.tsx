import { useEffect, useRef, useState, type ChangeEvent } from "react";
import styles from "./RefExamples.module.css";

export const DebouncedLogger = () => {
    const [value, setValue] = useState<string>("");
    const timeoutIdRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const nextValue = e.target.value;
        setValue(nextValue);

        if (timeoutIdRef.current !== null) {
            clearTimeout(timeoutIdRef.current);
        }

        timeoutIdRef.current = setTimeout(() => {
            console.log(`Введенный текст (debounce 1с): "${nextValue}"`);
        }, 1000);
    };

    useEffect(() => {
        return () => {
            if (timeoutIdRef.current !== null) {
                clearTimeout(timeoutIdRef.current);
            }
        };
    }, []);

    return (
        <div className={styles.container}>
            <input
                type="text"
                className={styles.input}
                value={value}
                onChange={handleChange}
                placeholder="Начните печатать..."
            />
        </div>
    );
};