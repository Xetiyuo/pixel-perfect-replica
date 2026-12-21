import { createServerFn } from "@tanstack/react-start";
import { contactSchema } from "./contact-schema";
export const sendContact = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => contactSchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const id = crypto.randomUUID();
    const { error } = await supabaseAdmin
      .from("contact_submissions")
      .insert({ id, name: data.name, email: data.email, message: data.message });
    if (error) return { ok: false };
    if (!data.trap) {
      const { notifyOwner } = await import("@lovable.dev/email-js");
      const result = await notifyOwner(
        {
          subject: "SEZIM AI — new contact message",
          text: `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`,
          replyTo: data.email,
        },
        { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `contact-${id}` },
      );
      console.log("owner notification", JSON.stringify(result));
    }
    return { ok: true };
  });
