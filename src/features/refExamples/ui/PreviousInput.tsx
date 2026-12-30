import { useEffect, useRef, useState, type ChangeEvent } from "react";
import styles from "./RefExamples.module.css";

export const PreviousInput = () => {
    const [value, setValue] = useState<string>("");
    const prevValueRef = useRef<string>("");

    useEffect(() => {
        prevValueRef.current = value;
    }, [value]);

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setValue(e.target.value);
    };

    return (
        <div className={styles.container}>
            <input
                type="text"
                className={styles.input}
                value={value}
                onChange={handleChange}
                placeholder="Введите текст..."
            />
            <p className={styles.text}>
                Предыдущее значение:{" "}
                <span className={styles.highlight}>{prevValueRef.current || ""}</span>
            </p>
        </div>
    );
};