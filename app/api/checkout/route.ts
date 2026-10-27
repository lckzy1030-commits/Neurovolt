import { isStripeConfigured, originFromRequest } from "@/lib/billing";

export async function GET() {
  return Response.json({ configured: isStripeConfigured() });
}

export async function POST(request: Request) {
  const secret = process.env.STRIPE_SECRET_KEY?.trim();
  const price = process.env.STRIPE_PRICE_ID?.trim();

  if (!secret || !price) {
    return Response.json(
      {
        configured: false,
        error: "stripe_unconfigured",
        message: "Stripe n’est pas encore branché. Le parcours Pro est prêt — il manque les clés.",
      },
      { status: 503 },
    );
  }

  const origin = originFromRequest(request);
  const body = new URLSearchParams({
    mode: "subscription",
    success_url: `${origin}/pricing?checkout=success`,
    cancel_url: `${origin}/pricing?checkout=cancel`,
    allow_promotion_codes: "true",
    "line_items[0][price]": price,
    "line_items[0][quantity]": "1",
  });

  const stripeRes = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${secret}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body,
  });

  const data = (await stripeRes.json()) as { id?: string; url?: string; error?: { message?: string } };

  if (!stripeRes.ok || !data.url) {
    return Response.json(
      {
        configured: true,
        error: "stripe_session",
        message: data.error?.message ?? "Impossible d’ouvrir Stripe pour le moment.",
      },
      { status: 502 },
    );
  }

  return Response.json({ configured: true, url: data.url, id: data.id });
}
