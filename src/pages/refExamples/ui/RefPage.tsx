import { ClickTimer, PreviousInput, FocusTracker, DebouncedLogger, WebSocketLogger } from "features/refExamples";
import styles from "./RefPage.module.css";

export const RefPage = () => {
    return (
        <main className={styles.page}>
            <h1 className={styles.title}>Работа с useRef</h1>

            <section className={styles.section}>
                <h2 className={styles.subtitle}>1. Компонент ClickTimer</h2>
                <ClickTimer />
            </section>

            <section className={styles.section}>
                <h2 className={styles.subtitle}>2. Компонент PreviousInput</h2>
                <PreviousInput />
            </section>

            <section className={styles.section}>
                <h2 className={styles.subtitle}>3. Компонент FocusTracker</h2>
                <FocusTracker />
            </section>

            <section className={styles.section}>
                <h2 className={styles.subtitle}>4. Компонент DebouncedLogger</h2>
                <DebouncedLogger />
            </section>

            <section className={styles.section}>
                <h2 className={styles.subtitle}>5. Компонент WebSocketLogger</h2>
                <WebSocketLogger />
            </section>
        </main>
    );
};