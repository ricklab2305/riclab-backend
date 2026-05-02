import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema(
  {
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
    quantity: { type: Number, required: true },
    price: { type: Number, required: true }
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    products: { type: [orderItemSchema], default: [] },
    total: { type: Number, required: true },
    customer: {
      name: { type: String, default: "" },
      phone: { type: String, default: "" },
      email: { type: String, default: "" },
      address: { type: String, default: "" }
    },
    trackingCode: { type: String, default: "" },
    invoiceNumber: { type: String, default: "" },
    shippingAddress: { type: String, default: "" },
    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "failed", "refunded", "offline"],
      default: "pending"
    },
    paymentMethod: { type: String, default: "manual" },
    paymentReference: { type: String, default: "" },
    timeline: {
      type: [
        new mongoose.Schema(
          {
            status: { type: String, required: true },
            note: { type: String, default: "" },
            timestamp: { type: Date, default: Date.now }
          },
          { _id: false }
        )
      ],
      default: []
    },
    status: {
      type: String,
      enum: ["New", "Confirmed", "Packed", "Shipped", "Delivered", "Cancelled", "Refunded", "pending", "confirmed", "processing", "shipped", "delivered"],
      default: "New"
    },
    notificationLog: { type: [String], default: [] }
  },
  { timestamps: true }
);

export const Order = mongoose.model("Order", orderSchema);
