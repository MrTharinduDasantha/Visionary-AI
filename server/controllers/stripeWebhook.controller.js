// Receives Stripe events and credits the user on successful payment.
// IMPORTANT: this route must use express.raw() — NOT express.json() — to preserve the original body for signature verification.

import stripe from "../configs/stripe.config.js";
import Payment from "../models/payment.model.js";
import User from "../models/user.model.js";
import { addCredits } from "../utils/credit.util.js";
import { sendPurchaseReceiptEmail } from "../utils/email.util.js";

// ────────────────────────────────────────────────────────────
// POST /api/webhook/stripe
// ────────────────────────────────────────────────────────────
export const handleStripeWebhook = async (req, res) => {
  const sig = req.headers["stripe-signature"];
  let event;

  try {
    // 1. Verify the signature with the raw body
    event = stripe.webhooks.constructEvent(
      req.body, // raw Buffer
      sig,
      process.env.STRIPE_WEBHOOK_SECRET,
    );
  } catch (err) {
    console.error("⚠️ Stripe signature verification failed:", err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  try {
    switch (event.type) {
      // ─────────────────────────────────────────────────
      // Checkout completed — grant credits (idempotent)
      // ─────────────────────────────────────────────────
      case "checkout.session.completed": {
        const session = event.data.object;
        const { paymentId, userId, credits } = session.metadata || {};

        if (!paymentId || !userId || !credits) {
          console.warn("Missing metadata in checkout.session.completed");
          break;
        }

        const payment = await Payment.findOne({ paymentId });
        if (!payment) {
          console.warn("Payment record not found:", paymentId);
          break;
        }

        // Idempotency guard — webhook can fire more than once
        if (payment.creditsGranted) {
          console.log(`Payment ${paymentId} already processed — skipping.`);
          break;
        }

        // Mark as succeeded
        payment.status = "succeeded";
        payment.stripePaymentIntentId = session.payment_intent;
        await payment.save();

        // Credit the user atomically + log the transaction
        const creditAmount = Number(credits);
        await addCredits(
          userId,
          creditAmount,
          "purchase",
          `Purchased ${payment.packageSnapshot.name} pack`,
          {
            paymentId: payment.paymentId,
            packageId: payment.package.toString(),
          },
        );

        // Mark credits granted so we never double-credit
        payment.creditsAdded = creditAmount;
        payment.creditsGranted = true;
        await payment.save();

        // Send receipt email (non-blocking)
        const user = await User.findById(userId);
        if (user) {
          sendPurchaseReceiptEmail(user.email, user.name, {
            packageName: payment.packageSnapshot.name,
            credits: creditAmount,
            amount: payment.amount,
            currency: payment.currency,
            paymentId: payment.paymentId,
          }).catch((err) => console.warn("Receipt email failed:", err.message));
        }

        console.log(`✅ Credits granted: ${creditAmount} → user ${userId}`);
        break;
      }

      // ─────────────────────────────────────────────────
      // Checkout expired or async payment failed
      // ─────────────────────────────────────────────────
      case "checkout.session.expired":
      case "checkout.session.async_payment_failed":
      case "payment_intent.payment_failed": {
        const session = event.data.object;
        const paymentId = session.metadata?.paymentId;

        if (paymentId) {
          await Payment.updateOne(
            { paymentId, status: "pending" },
            { $set: { status: "failed" } },
          );
          console.log(`❌ Payment failed: ${paymentId}`);
        }
        break;
      }

      default:
        console.log(`ℹ️ Unhandled Stripe event: ${event.type}`);
    }

    // Always 200 OK so Stripe doesn't retry indefinitely
    res.status(200).json({ received: true });
  } catch (err) {
    console.error("Stripe webhook handler error:", err);
    res.status(500).json({ error: "Webhook handler failed." });
  }
};
