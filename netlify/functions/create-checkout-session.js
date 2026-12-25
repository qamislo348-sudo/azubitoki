const Stripe = require("stripe");

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, headers: { "Allow": "POST" }, body: "Method Not Allowed" };
  }

  const secretKey = process.env.STRIPE_SECRET_KEY;
  const priceId = process.env.STRIPE_PRICE_ID;
  const siteUrl = process.env.URL || process.env.SITE_URL;

  if (!secretKey || !priceId || !siteUrl) {
    return json(500, { error: "Zahlungen sind noch nicht vollständig konfiguriert. Bitte später erneut versuchen." });
  }

  let payload;
  try {
    payload = JSON.parse(event.body || "{}");
  } catch {
    return json(400, { error: "Ungültige Anfrage." });
  }

  const email = String(payload.email || "").trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return json(400, { error: "Bitte gib eine gültige E-Mail-Adresse ein." });
  }

  try {
    const stripe = new Stripe(secretKey);
    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      customer_email: email,
      line_items: [{ price: priceId, quantity: 1 }],
      allow_promotion_codes: true,
      billing_address_collection: "required",
      success_url: `${siteUrl}/?abo=erfolgreich&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/?abo=abgebrochen`,
      metadata: { product: "AzubiStarter Plus" }
    });
    return json(200, { url: session.url });
  } catch (error) {
    console.error("Stripe Checkout error:", error.message);
    return json(502, { error: "Die Zahlungsseite konnte gerade nicht erstellt werden." });
  }
};

function json(statusCode, body) {
  return {
    statusCode,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff"
    },
    body: JSON.stringify(body)
  };
}
