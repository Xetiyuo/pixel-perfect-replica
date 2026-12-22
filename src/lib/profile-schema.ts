import { z } from "zod";
export const profileSchema = z.object({
  display_name: z.string().trim().min(1).max(80),
  avatar: z.enum(["cyan", "blue", "purple", "green"]),
});
