import { Product } from "../models/Product.js";

export const getProducts = async (req, res) => {
  const filter = req.query.all === "true" ? {} : { status: { $ne: "inactive" } };
  if (req.query.category) filter.category = req.query.category;
  if (req.query.featured === "true") filter.featured = true;
  const products = await Product.find(filter).sort({ featured: -1, createdAt: -1 });
  res.json(products);
};

export const createProduct = async (req, res) => {
  const toArray = (value) =>
    Array.isArray(value)
      ? value
      : String(value || "")
          .split("\n")
          .map((item) => item.trim())
          .filter(Boolean);

  const product = await Product.create({
    ...req.body,
    componentsIncluded: toArray(req.body.componentsIncluded),
    galleryImages: toArray(req.body.galleryImages)
  });
  res.status(201).json(product);
};

export const updateProduct = async (req, res) => {
  const toArray = (value) =>
    Array.isArray(value)
      ? value
      : String(value || "")
          .split("\n")
          .map((item) => item.trim())
          .filter(Boolean);
  const payload = {
    ...req.body,
    componentsIncluded: req.body.componentsIncluded ? toArray(req.body.componentsIncluded) : undefined,
    galleryImages: req.body.galleryImages ? toArray(req.body.galleryImages) : undefined
  };
  Object.keys(payload).forEach((key) => payload[key] === undefined && delete payload[key]);
  const product = await Product.findByIdAndUpdate(req.params.id, payload, { new: true });
  res.json(product);
};

export const deleteProduct = async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Product deleted" });
};
