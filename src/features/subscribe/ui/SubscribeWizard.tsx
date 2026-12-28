import { useActionState } from "react";
import {
  subscribeWizardAction,
  initialSubscribeState,
} from "../model/subscribeAction";
import styles from "./SubscribeWizard.module.css";

export const SubscribeWizard = () => {
  const [state, formAction, isPending] = useActionState(
    subscribeWizardAction,
    initialSubscribeState,
  );

  if (state.success) {
    return (
      <form action={formAction} className={styles.successBox}>
        <h3 className={styles.successTitle}>Подписка успешно оформлена!</h3>
        <p className={styles.successText}>
          Отправили письмо на <strong>{state.email}</strong>.
        </p>
        <button
          type="submit"
          name="intent"
          value="reset"
          className={styles.secondaryButton}
        >
          Оформить ещё одну подписку
        </button>
      </form>
    );
  }
  if (isPending)
    return (
      <p className={styles.pendingAlert}>
        Обработка запроса, пожалуйста, подождите...
      </p>
    );

  return (
    <form action={formAction} className={styles.wizard} noValidate>
      <div className={styles.stepsIndicator}>
        <span className={state.step === 1 ? styles.activeStep : ""}>
          Шаг 1: Ввод Email
        </span>
        <span className={state.step === 2 ? styles.activeStep : ""}>
          Шаг 2: Подтверждение
        </span>
      </div>

      {state.error && !isPending && (
        <p className={styles.errorAlert}>{state.error}</p>
      )}

      {state.step === 1 && (
        <>
          <div className={styles.field}>
            <label htmlFor="wizard-email" className={styles.label}>
              Ваш Email
            </label>
            <input
              id="wizard-email"
              name="email"
              type="email"
              defaultValue={state.email}
              placeholder="example@mail.ru"
              disabled={isPending}
              className={`${styles.input} ${state.error ? styles.inputError : ""}`}
            />
          </div>

          <button
            type="submit"
            disabled={isPending}
            className={styles.primaryButton}
          >
            Далее →
          </button>
        </>
      )}

      {state.step === 2 && (
        <>
          <div className={styles.confirmBox}>
            Вы действительно хотите подписаться на рассылку на адрес{" "}
            <strong>{state.email}</strong>?
          </div>

          <div className={styles.actions}>
            <button
              type="submit"
              name="intent"
              value="back"
              disabled={isPending}
              className={styles.secondaryButton}
            >
              ← Назад
            </button>
            <button
              type="submit"
              name="intent"
              value="confirm"
              disabled={isPending}
              className={styles.primaryButton}
            >
              {isPending ? "Подтверждаем..." : "Подтвердить подписку"}
            </button>
          </div>
        </>
      )}
    </form>
  );
};
