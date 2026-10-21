import { z } from "zod";

export const paginationAndSortingSchema = z.object({
  page: z.coerce.number().positive().min(0).default(1).catch(1),
  size: z.coerce.number().positive().min(5).default(5).catch(5),
});
