import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const contactSchema = z.object({
  kind: z.literal("contact"),
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(255),
  message: z.string().trim().min(1).max(2000),
});

const customSchema = z.object({
  kind: z.literal("custom"),
  name: z.string().trim().min(1).max(255),
  email: z.string().trim().email().max(255),
  notes: z.string().trim().max(2000).default(""),
  garment: z.string().max(40),
  color: z.string().max(40),
  graphic: z.string().max(40),
  text: z.string().max(14).default(""),
  placement: z.string().max(20),
});

const requestSchema = z.discriminatedUnion("kind", [contactSchema, customSchema]);

// Public endpoint: anyone can send a contact or custom-design request.
// Input is validated here; rows are only readable in the backend.
export const sendRequest = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => requestSchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    type Row = {
      kind: string;
      name: string;
      email: string;
      message?: string | null;
      notes?: string | null;
      garment?: string | null;
      color?: string | null;
      graphic?: string | null;
      custom_text?: string | null;
      placement?: string | null;
    };
    const row: Row =
      data.kind === "contact"
        ? { kind: data.kind, name: data.name, email: data.email, message: data.message }
        : {
            kind: data.kind,
            name: data.name,
            email: data.email,
            notes: data.notes || null,
            garment: data.garment,
            color: data.color,
            graphic: data.graphic,
            custom_text: data.text || null,
            placement: data.placement,
          };
    const { error } = await supabaseAdmin.from("form_requests").insert(row);
    if (error) {
      console.error("form_requests insert failed", error);
      throw new Error("Could not save request");
    }
    return { ok: true };
  });
