import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  registerSchema,
  type RegisterFormValues,
} from "../model/registerSchema";
import styles from "./RegisterForm.module.css";

interface RegisterFormProps {
  onSuccess?: () => void;
}

export const RegisterForm = ({ onSuccess }: RegisterFormProps) => {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    mode: "onTouched",
    defaultValues: {
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
      socialLinks: [{ url: "" }], // По умолчанию отображается одно поле
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "socialLinks",
  });

  const onSubmit = (data: RegisterFormValues) => {
    console.log("Данные регистрации:", data);
    reset();
    onSuccess?.();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form} noValidate>
      <div className={styles.field}>
        <label htmlFor="username" className={styles.label}>
          Имя пользователя
        </label>
        <input
          id="username"
          type="text"
          placeholder="ivan_ivanov"
          className={`${styles.input} ${errors.username ? styles.inputError : ""}`}
          {...register("username")}
        />
        {errors.username && (
          <p className={styles.error}>{errors.username.message}</p>
        )}
      </div>

      <div className={styles.field}>
        <label htmlFor="email" className={styles.label}>
          Email
        </label>
        <input
          id="email"
          type="email"
          placeholder="example@mail.ru"
          className={`${styles.input} ${errors.email ? styles.inputError : ""}`}
          {...register("email")}
        />
        {errors.email && <p className={styles.error}>{errors.email.message}</p>}
      </div>

      <div className={styles.field}>
        <label htmlFor="password" className={styles.label}>
          Пароль
        </label>
        <input
          id="password"
          type="password"
          placeholder="Минимум 6 символов"
          className={`${styles.input} ${errors.password ? styles.inputError : ""}`}
          {...register("password")}
        />
        {errors.password && (
          <p className={styles.error}>{errors.password.message}</p>
        )}
      </div>

      <div className={styles.field}>
        <label htmlFor="confirmPassword" className={styles.label}>
          Подтверждение пароля
        </label>
        <input
          id="confirmPassword"
          type="password"
          placeholder="Повторите пароль"
          className={`${styles.input} ${
            errors.confirmPassword ? styles.inputError : ""
          }`}
          {...register("confirmPassword")}
        />
        {errors.confirmPassword && (
          <p className={styles.error}>{errors.confirmPassword.message}</p>
        )}
      </div>

      <div className={styles.socialSection}>
        <label htmlFor="links" className={styles.label}>
          Социальные ссылки
        </label>

        {fields.map((field, index) => {
          const fieldError = errors.socialLinks?.[index]?.url;

          return (
            <div key={field.id} className={styles.socialRow}>
              <div className={styles.socialInputWrapper}>
                <input
                  type="url"
                  placeholder="https://github.com"
                  className={`${styles.input} ${fieldError ? styles.inputError : ""}`}
                  {...register(`socialLinks.${index}.url`)}
                />
                {fieldError && (
                  <p className={styles.error}>{fieldError.message}</p>
                )}
              </div>

              <button
                type="button"
                onClick={() => remove(index)}
                className={styles.removeButton}
              >
                Удалить
              </button>
            </div>
          );
        })}

        <button
          type="button"
          onClick={() => append({ url: "" })}
          className={styles.addButton}
        >
          + Добавить ссылку
        </button>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className={styles.submitButton}
      >
        Зарегистрироваться
      </button>
    </form>
  );
};
