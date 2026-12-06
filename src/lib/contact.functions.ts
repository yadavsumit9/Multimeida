import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export const submitContactMessage = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => {
    if (typeof input !== "object" || input === null) {
      throw new Error("Invalid request");
    }
    const raw = input as Record<string, unknown>;
    const name = clean(raw["name"], 120);
    const email = clean(raw["email"], 255);
    const phone = clean(raw["phone"], 40);
    const service = clean(raw["service"], 120);
    const message = clean(raw["message"], 2000);

    if (!name) throw new Error("Please enter your name.");
    if (!email || !EMAIL_RE.test(email)) throw new Error("Please enter a valid email address.");
    if (!message) throw new Error("Please write a short message.");

    return { name, email, phone, service, message };
  })
  .handler(async ({ data }) => {
    const supabasePublic = createClient(
      process.env["SUPABASE_URL"]!,
      process.env["SUPABASE_PUBLISHABLE_KEY"]!,
      { auth: { persistSession: false, autoRefreshToken: false } }
    );

    const { error } = await supabasePublic.from("contact_messages").insert({
      name: data.name,
      email: data.email,
      phone: data.phone || null,
      service: data.service || null,
      message: data.message,
    });

    if (error) {
      console.error("Contact form insert failed:", error.message);
      return {
        ok: false as const,
        error: "We couldn't send your message right now. Please try again or reach us on WhatsApp.",
      };
    }

    return { ok: true as const };
  });
