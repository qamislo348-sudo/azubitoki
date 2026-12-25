const Stripe = require("stripe");

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, headers: { "Allow": "POST" }, body: "Method Not Allowed" };
  }

  const secretKey = process.env.STRIPE_SECRET_KEY;
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secretKey || !webhookSecret) {
    return { statusCode: 500, body: "Webhook is not configured." };
  }

  const stripe = new Stripe(secretKey);
  const signature = event.headers["stripe-signature"] || event.headers["Stripe-Signature"];
  const rawBody = event.isBase64Encoded
    ? Buffer.from(event.body || "", "base64")
    : Buffer.from(event.body || "", "utf8");

  let stripeEvent;
  try {
    stripeEvent = stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);
  } catch (error) {
    console.error("Invalid Stripe webhook signature:", error.message);
    return { statusCode: 400, body: "Invalid signature." };
  }

  // TODO production: persist this event in a database and update the user's entitlement.
  // Never grant premium access based only on the browser redirect.
  switch (stripeEvent.type) {
    case "checkout.session.completed":
    case "customer.subscription.created":
    case "customer.subscription.updated":
    case "customer.subscription.deleted":
    case "invoice.payment_failed":
      console.log("Stripe event received:", stripeEvent.type, stripeEvent.id);
      break;
    default:
      console.log("Unhandled Stripe event:", stripeEvent.type);
  }

  return { statusCode: 200, body: JSON.stringify({ received: true }) };
};
