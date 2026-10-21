import * as z from "zod";

export const userChangePasswordSchema = z.object({
  currentPassword: z
    .string()
    .min(1, "La contraseña actual es requerida.")
    .regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, {
      message:
        "La contraseña debe tener al menos 8 caracteres e incluir al menos una letra mayúscula, una letra minúscula, un número y un carácter especial.",
    }),
  confirmNewPassword: z
    .string()
    .min(1, "La confirmación de la nueva contraseña es requerida.")
    .refine((val) => val !== undefined, {
      message: "La confirmación de la nueva contraseña es requerida.",
    }),
  newPassword: z
    .string()
    .min(1, "La nueva contraseña es requerida.")
    .regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, {
      message:
        "La contraseña debe tener al menos 8 caracteres e incluir al menos una letra mayúscula, una letra minúscula, un número y un carácter especial.",
    }),
}).refine((data) => data.newPassword === data.confirmNewPassword, {
  message: "Las contraseñas nuevas deben coincidir.",
  path: ["confirmNewPassword"],
});

export type UserChangePasswordForm = z.infer<typeof userChangePasswordSchema>;

export const adminChangePasswordSchema = z.object({
  newPassword: z
    .string()
    .min(1, "La nueva contraseña es requerida.")
    .regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, {
      message:
        "La contraseña debe tener al menos 8 caracteres e incluir al menos una letra mayúscula, una letra minúscula, un número y un carácter especial.",
    }),
});

export type AdminChangePasswordForm = z.infer<typeof adminChangePasswordSchema>;

export type ChangePasswordRequest = AdminChangePasswordForm;
