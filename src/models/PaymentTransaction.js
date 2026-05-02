import mongoose from "mongoose";

const paymentTransactionSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    order: { type: mongoose.Schema.Types.ObjectId, ref: "Order" },
    provider: { type: String, default: "razorpay" },
    amount: { type: Number, required: true },
    currency: { type: String, default: "INR" },
    status: {
      type: String,
      enum: ["draft", "created", "authorized", "captured", "failed", "refunded"],
      default: "draft"
    },
    providerOrderId: { type: String, default: "" },
    providerPaymentId: { type: String, default: "" },
    notes: { type: mongoose.Schema.Types.Mixed, default: {} }
  },
  { timestamps: true }
);

export const PaymentTransaction = mongoose.model("PaymentTransaction", paymentTransactionSchema);
