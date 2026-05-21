// Initializes a single Stripe SDK instance for the entire server.

import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2024-10-28.acacia", // pin API version for stability
});

export default stripe;
