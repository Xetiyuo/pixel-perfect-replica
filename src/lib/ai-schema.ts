import { z } from "zod";
export const aiSchema = z
  .object({
    kind: z.enum(["chat", "translate", "vision"]),
    lang: z.enum(["kz", "ru", "en"]),
    text: z.string().trim().max(4000),
    from: z.enum(["kz", "ru", "en"]).optional(),
    to: z.enum(["kz", "ru", "en"]).optional(),
    history: z
      .array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().max(6000) }))
      .max(12)
      .default([]),
    image: z
      .string()
      .max(7_000_000)
      .regex(/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/)
      .optional(),
    consent: z.boolean().default(false),
  })
  .superRefine((v, ctx) => {
    if (v.kind !== "vision" && !v.text)
      ctx.addIssue({ code: "custom", message: "Text required", path: ["text"] });
    if (v.kind === "translate" && (!v.from || !v.to))
      ctx.addIssue({ code: "custom", message: "Languages required" });
    if (v.kind === "vision" && (!v.image || !v.consent))
      ctx.addIssue({ code: "custom", message: "Image and permission required" });
  });
export type AIInput = z.input<typeof aiSchema>;
