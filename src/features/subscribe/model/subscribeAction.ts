import { z } from "zod";

export interface SubscribeWizardState {
  step: 1 | 2;
  email: string;
  error: string | null;
  success: boolean;
}

export const initialSubscribeState: SubscribeWizardState = {
  step: 1,
  email: "",
  error: null,
  success: false,
};

const emailSchema = z
  .string()
  .min(1, "Email обязателен для заполнения")
  .email("Введите корректный email");

export async function subscribeWizardAction(
  prevState: SubscribeWizardState,
  formData: FormData,
): Promise<SubscribeWizardState> {
  const intent = formData.get("intent");

  if (intent === "back") {
    return {
      ...prevState,
      step: 1,
      error: null,
    };
  }

  if (intent === "reset") {
    return initialSubscribeState;
  }

  if (prevState.step === 1) {
    const rawEmail = String(formData.get("email") ?? "").trim();
    const parsed = emailSchema.safeParse(rawEmail);

    if (!parsed.success) {
      return {
        ...prevState,
        email: rawEmail,
        error: parsed.error.issues[0]?.message ?? "Некорректный email",
      };
    }

    return {
      step: 2,
      email: parsed.data,
      error: null,
      success: false,
    };
  }

  await new Promise((resolve) => setTimeout(resolve, 1200));

  return {
    ...prevState,
    error: null,
    success: true,
  };
}
