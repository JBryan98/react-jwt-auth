import * as z from "zod";

export const updateUserSchema = z.object({
  firstName: z.string().min(1, "El nombre es requerido."),
  lastName: z.string().min(1, "El apellido es requerido."),
  email: z.email("El correo electrónico no es válido."),
  roleIds: z
    .array(z.number())
    .min(1, "Debe seleccionar al menos un rol para el usuario."),
});
export type UpdateUserForm = z.infer<typeof updateUserSchema>;

export const createUserSchema = z.object({
  ...updateUserSchema.shape,
  username: z.string().min(1, "El nombre de usuario es requerido."),
  password: z
    .string()
    .min(1, "La contraseña es requerida.")
    .regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, {
      message:
        "La contraseña debe tener al menos 8 caracteres e incluir al menos una letra mayúscula, una letra minúscula, un número y un carácter especial.",
    }),
});
export type CreateUserForm = z.infer<typeof createUserSchema>;
