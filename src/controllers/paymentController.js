import { Order } from "../models/Order.js";
import { PaymentTransaction } from "../models/PaymentTransaction.js";

export const getPaymentConfig = async (req, res) => {
  res.json({
    provider: "razorpay",
    enabled: Boolean(process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET),
    keyId: process.env.RAZORPAY_KEY_ID || "",
    message: "Razorpay structure is ready. Add live keys and webhook verification to activate real capture."
  });
};

export const createPaymentIntent = async (req, res) => {
  const { orderId } = req.body;
  const order = await Order.findById(orderId);

  if (!order) {
    return res.status(404).json({ message: "Order not found" });
  }

  if (req.user.role !== "admin" && order.user.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: "Not allowed to create payment for this order" });
  }

  const transaction = await PaymentTransaction.create({
    user: req.user._id,
    order: order._id,
    amount: order.total,
    status: "created",
    providerOrderId: `razorpay_order_${Date.now()}`,
    notes: {
      placeholder: true,
      message: "Replace with Razorpay order creation in production."
    }
  });

  res.status(201).json(transaction);
};

export const getPayments = async (req, res) => {
  const query = req.user.role === "admin" ? {} : { user: req.user._id };
  const payments = await PaymentTransaction.find(query)
    .populate("order", "total status trackingCode")
    .sort({ createdAt: -1 });

  res.json(payments);
};

export const updatePaymentStatus = async (req, res) => {
  const payment = await PaymentTransaction.findByIdAndUpdate(
    req.params.id,
    {
      status: req.body.status,
      providerPaymentId: req.body.providerPaymentId || "",
      notes: req.body.notes || {}
    },
    { new: true }
  );

  res.json(payment);
};

export const razorpayWebhook = async (req, res) => {
  const transaction = await PaymentTransaction.findOneAndUpdate(
    { providerPaymentId: req.body.payload?.payment?.entity?.id || req.body.providerPaymentId },
    {
      status: req.body.event?.includes("failed") ? "failed" : "captured",
      notes: req.body
    },
    { new: true, upsert: false }
  );

  if (transaction?.order) {
    await Order.findByIdAndUpdate(transaction.order, {
      paymentStatus: transaction.status === "captured" ? "paid" : "failed",
      paymentReference: transaction.providerPaymentId
    });
  }

  res.json({ received: true });
};
