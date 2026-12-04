import { z } from "zod";

export const userFilterSchema = z.object({
  roleIds: z
    .array(z.number())
    .min(1, "Debes seleccionar al menos un rol")
    .default([])
    .catch([]),
  enabled: z.boolean().nullable().default(null),
});

export type UserFilter = z.infer<typeof userFilterSchema>;
