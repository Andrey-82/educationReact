import { z } from "zod";

export const registerSchema = z
  .object({
    username: z.string().min(1, "Имя пользователя обязательно"),
    email: z
      .string()
      .min(1, "Email обязателен")
      .email("Введите корректный email (должен содержать @)"),
    password: z
      .string()
      .min(1, "Пароль обязателен")
      .min(6, "Пароль должен содержать минимум 6 символов"),
    confirmPassword: z.string().min(1, "Подтверждение пароля обязательно"),
    socialLinks: z.array(
      z.object({
        url: z
          .string()
          .min(1, "Укажите ссылку или удалите поле")
          .url("Некорректный URL"),
      }),
    ),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Пароли не совпадают",
    path: ["confirmPassword"],
  });

export type RegisterFormValues = z.infer<typeof registerSchema>;
