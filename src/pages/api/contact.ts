import type { APIRoute } from "astro";
import { supabase } from "../../lib/supabase";

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const formData = await request.formData();

  // Honeypot check: silently ignore bots without touching Supabase
  const honeypot = String(formData.get("company_website") || "").trim();
  if (honeypot) {
    return new Response(
      JSON.stringify({ message: "Message received! We'll reply shortly." }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  }

  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const message = String(formData.get("message") || "").trim();

  if (!name || !email.includes("@") || !message) {
    return new Response(JSON.stringify({ message: "Please complete all required fields." }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

const { error } = await supabase
    .from("contact_messages")
    .insert({ name, email, message });

  if (error) {
    console.error("Supabase contact error:", error);
    return new Response(
      JSON.stringify({ message: "Something went wrong sending your message. Please try again." }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }

  return new Response(
    JSON.stringify({ message: "Message received! We'll reply shortly." }),
    { status: 200, headers: { "Content-Type": "application/json" } }
  );
};
