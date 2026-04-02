import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export default async function handler(req, res) {
  const { tool } = req.query;

  let price = 0;
  let name = "";

  if (tool === "seo") {
    price = 2900;
    name = "SEO Tool";
  } else if (tool === "ai") {
    price = 4900;
    name = "AI Tool";
  }

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    line_items: [{
      price_data: {
        currency: "usd",
        product_data: { name },
        unit_amount: price,
      },
      quantity: 1,
    }],
    mode: "payment",
    success_url: `${req.headers.origin}/success.html`,
    cancel_url: `${req.headers.origin}`,
  });

  res.writeHead(302, { Location: session.url });
  res.end();
}