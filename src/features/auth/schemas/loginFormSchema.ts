import * as z from "zod";

export const loginFormSchema = z.object({
  username: z.string().min(1, "El nombre de usuario es requerido."),
  password: z
    .string()
    .min(1, "La contraseña es requerida.")
    .regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, {
      message:
        "La contraseña debe tener al menos 8 caracteres e incluir al menos una letra mayúscula, una letra minúscula, un número y un carácter especial.",
    }),
});

export type LoginFormSchema = z.infer<typeof loginFormSchema>;
