import { Link, useNavigate } from "react-router";
import styles from "./NotFoundPage.module.css";

export const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.container}>
      <h1 className={styles.code}>404</h1>
      <h2 className={styles.title}>Страница не найдена</h2>
      <p className={styles.description}>
        Похоже, вы перешли по неверной ссылке или страница была удалена.
      </p>

      <div className={styles.actions}>
        <button
          type="button"
          onClick={() => navigate(-1)}
          className={styles.secondaryButton}
        >
          Назад
        </button>
        <Link to="/" className={styles.primaryButton}>
          На главную
        </Link>
      </div>
    </div>
  );
};
