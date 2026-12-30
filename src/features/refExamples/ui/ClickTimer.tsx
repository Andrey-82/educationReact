import { useRef } from "react";
import styles from "./RefExamples.module.css";

interface ClickData {
    startTime: number | null;
    clickCount: number;
}

export const ClickTimer = () => {
    const clickDataRef = useRef<ClickData>({
        startTime: null,
        clickCount: 0,
    });

    const handleClick = () => {
        const now = Date.now();
        const data = clickDataRef.current;

        data.clickCount += 1;

        if (data.startTime === null) {
            data.startTime = now;
            console.log(`Всего кликов: ${data.clickCount}`);
            return;
        }

        const diff = now - data.startTime;
        console.log(
            `С первого клика прошло: ${diff} мс | Всего кликов: ${data.clickCount}`
        );
    };

    return (
        <div className={styles.container}>
            <button type="button" className={styles.button} onClick={handleClick}>
                Кликнуть
            </button>
        </div>
    );
};