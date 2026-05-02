import { GalleryItem } from "../models/GalleryItem.js";

export const getGallery = async (req, res) => {
  const items = await GalleryItem.find().sort({ createdAt: -1 });
  res.json(items);
};

export const createGalleryItem = async (req, res) => {
  const image = req.file ? `/uploads/${req.file.filename}` : req.body.image;
  const item = await GalleryItem.create({
    title: req.body.title,
    description: req.body.description,
    image
  });
  res.status(201).json(item);
};

export const deleteGalleryItem = async (req, res) => {
  await GalleryItem.findByIdAndDelete(req.params.id);
  res.json({ message: "Gallery item deleted" });
};
