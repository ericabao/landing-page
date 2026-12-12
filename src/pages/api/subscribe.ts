import type { APIRoute } from "astro";
import { supabase } from "../../lib/supabase";

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const formData = await request.formData();

  // Honeypot check: silently ignore bots without touching Supabase
  const honeypot = String(formData.get("company_website") || "").trim();
  if (honeypot) {
    return new Response(
      JSON.stringify({ message: "Thanks for subscribing! Check your inbox soon." }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  }

  const email = String(formData.get("email") || "").trim().toLowerCase();

  if (!email || !email.includes("@")) {
    return new Response(JSON.stringify({ message: "Please enter a valid email address." }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

const { error } = await supabase
    .from("newsletter_subscribers")
    .insert({ email });

  if (error) {
    // 23505 = unique_violation (email already subscribed)
    if (error.code === "23505") {
      return new Response(
        JSON.stringify({ message: "You're already subscribed! Thanks for being with us." }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    }

    console.error("Supabase subscribe error:", error);
    return new Response(
      JSON.stringify({ message: "Could not save your subscription. Please try again." }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }

  return new Response(
    JSON.stringify({ message: "Thanks for subscribing! Check your inbox soon." }),
    { status: 200, headers: { "Content-Type": "application/json" } }
  );
};
