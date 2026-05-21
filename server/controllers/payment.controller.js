// controllers/payment.controller.js
// Create Stripe Checkout sessions + view purchase history.

import stripe from "../configs/stripe.config.js";
import Package from "../models/package.model.js";
import Payment from "../models/payment.model.js";
import { generateCustomId } from "../utils/generationId.util.js";
import { successResponse, errorResponse } from "../utils/response.util.js";

// ────────────────────────────────────────────────────────────
// POST /api/payment/checkout — body: { packageId }
// Creates a Stripe Checkout Session and returns the URL.
// ────────────────────────────────────────────────────────────
export const createCheckoutSession = async (req, res, next) => {
  try {
    const { packageId } = req.body;
    if (!packageId) {
      return errorResponse(res, 400, "Package ID is required.");
    }

    const pack = await Package.findOne({ _id: packageId, isActive: true });
    if (!pack) return errorResponse(res, 404, "Package not found.");

    // 1. Create our own Payment record first (pending state)
    const payment = await Payment.create({
      paymentId: generateCustomId("PAY"),
      user: req.user._id,
      package: pack._id,
      packageSnapshot: {
        name: pack.name,
        credits: pack.credits,
        price: pack.price,
        currency: pack.currency,
      },
      amount: pack.price,
      currency: pack.currency,
      creditsAdded: 0,
      status: "pending",
    });

    // 2. Create the Stripe Checkout session
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      customer_email: req.user.email,
      line_items: [
        {
          price_data: {
            currency: pack.currency.toLowerCase(),
            product_data: {
              name: `${pack.name} — ${pack.credits} credits`,
              description:
                pack.description ||
                `Top-up ${pack.credits} credits to your Visionary AI account.`,
            },
            // Stripe expects amounts in the smallest currency unit (e.g. cents)
            unit_amount: Math.round(pack.price * 100),
          },
          quantity: 1,
        },
      ],
      success_url: `${process.env.CLIENT_URL}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.CLIENT_URL}/payment/failure?session_id={CHECKOUT_SESSION_ID}`,
      // Metadata is echoed back by the webhook — used for idempotent crediting
      metadata: {
        paymentId: payment.paymentId,
        userId: req.user._id.toString(),
        packageId: pack._id.toString(),
        credits: pack.credits.toString(),
      },
    });

    // 3. Persist the Stripe session ID on our record
    payment.stripeSessionId = session.id;
    await payment.save();

    return successResponse(res, 200, "Checkout session created.", {
      url: session.url,
      sessionId: session.id,
      paymentId: payment.paymentId,
    });
  } catch (err) {
    console.error("Stripe checkout error:", err);
    return errorResponse(res, 500, "Failed to start checkout.");
  }
};

// ────────────────────────────────────────────────────────────
// GET /api/payment/verify/:sessionId
// Lets the client confirm the status of a checkout session after redirect.
// ────────────────────────────────────────────────────────────
export const verifyPayment = async (req, res, next) => {
  try {
    const payment = await Payment.findOne({
      stripeSessionId: req.params.sessionId,
      user: req.user._id,
    }).populate("package");

    if (!payment) return errorResponse(res, 404, "Payment not found.");

    return successResponse(res, 200, "Payment status fetched.", { payment });
  } catch (err) {
    next(err);
  }
};

// ────────────────────────────────────────────────────────────
// GET /api/payment/history — User's purchase history
// ────────────────────────────────────────────────────────────
export const getMyPaymentHistory = async (req, res, next) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    const [payments, total] = await Promise.all([
      Payment.find({ user: req.user._id })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Number(limit))
        .populate("package", "name credits price"),
      Payment.countDocuments({ user: req.user._id }),
    ]);

    return successResponse(res, 200, "Purchase history fetched.", {
      payments,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        totalPages: Math.ceil(total / Number(limit)),
      },
    });
  } catch (err) {
    next(err);
  }
};
