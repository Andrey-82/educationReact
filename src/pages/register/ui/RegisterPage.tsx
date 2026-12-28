import { useNavigate } from "react-router";
import { RegisterForm } from "features/register";
import styles from "./RegisterPage.module.css";

export const RegisterPage = () => {
  const navigate = useNavigate();

  const handleSuccess = () => {
    alert("Регистрация прошла успешно!");
    navigate("/");
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>Регистрация</h1>
        <RegisterForm onSuccess={handleSuccess} />
      </div>
    </div>
  );
};
