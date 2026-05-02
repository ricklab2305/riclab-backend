import { Cart } from "../models/Cart.js";
import { Order } from "../models/Order.js";
import { adminRoles } from "../middleware/authMiddleware.js";

export const createOrder = async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id }).populate("items.product");

  if (!cart || !cart.items.length) {
    return res.status(400).json({ message: "Cart is empty" });
  }

  const products = cart.items.map((item) => ({
    product: item.product._id,
    quantity: item.quantity,
    price: item.product.price
  }));

  const total = products.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const order = await Order.create({
    user: req.user._id,
    products,
    total,
    status: "New",
    customer: req.body.customer || {},
    shippingAddress: req.body.shippingAddress || "",
    trackingCode: `RIC${Date.now()}`,
    invoiceNumber: `INV-${Date.now()}`,
    paymentMethod: req.body.paymentMethod || "manual",
    paymentStatus: req.body.paymentStatus || "pending",
    timeline: [
      {
        status: "New",
        note: "Order placed successfully"
      }
    ]
  });

  cart.items = [];
  await cart.save();

  res.status(201).json(order);
};

export const getOrders = async (req, res) => {
  const query = adminRoles.includes(req.user.role) ? {} : { user: req.user._id };
  const orders = await Order.find(query)
    .populate("user", "name email")
    .populate("products.product", "name image")
    .sort({ createdAt: -1 });

  res.json(orders);
};

export const updateOrderStatus = async (req, res) => {
  const order = await Order.findById(req.params.id);

  if (!order) {
    return res.status(404).json({ message: "Order not found" });
  }

  order.status = req.body.status;
  order.paymentStatus = req.body.paymentStatus || order.paymentStatus;
  order.paymentReference = req.body.paymentReference || order.paymentReference;
  order.timeline.push({
    status: req.body.status,
    note: req.body.note || `Order moved to ${req.body.status}`
  });
  await order.save();

  res.json(order);
};

export const getOrderTracking = async (req, res) => {
  const order = await Order.findById(req.params.id)
    .populate("products.product", "name image")
    .populate("user", "name email");

  if (!order) {
    return res.status(404).json({ message: "Order not found" });
  }

  if (!adminRoles.includes(req.user.role) && order.user._id.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: "Not allowed to view this order" });
  }

  res.json({
    orderId: order._id,
    trackingCode: order.trackingCode,
    status: order.status,
    timeline: order.timeline,
    shippingAddress: order.shippingAddress,
    total: order.total,
    products: order.products
  });
};

export const updateOrderTracking = async (req, res) => {
  const order = await Order.findById(req.params.id);

  if (!order) {
    return res.status(404).json({ message: "Order not found" });
  }

  order.trackingCode = req.body.trackingCode || order.trackingCode;
  order.shippingAddress = req.body.shippingAddress || order.shippingAddress;
  order.paymentStatus = req.body.paymentStatus || order.paymentStatus;
  order.paymentReference = req.body.paymentReference || order.paymentReference;

  if (req.body.status) {
    order.status = req.body.status;
    order.timeline.push({
      status: req.body.status,
      note: req.body.note || `Tracking updated to ${req.body.status}`
    });
  }

  await order.save();
  res.json(order);
};
