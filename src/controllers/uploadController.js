import fs from "fs/promises";
import path from "path";
import sharp from "sharp";

const uploadDir = path.resolve("uploads");
const iconLimit = 2 * 1024 * 1024;
const largeImageLimit = 5 * 1024 * 1024;
const rasterMimeTypes = new Set(["image/png", "image/jpeg", "image/jpg", "image/webp"]);

const sanitizeBaseName = (filename = "image") =>
  path.basename(filename, path.extname(filename)).replace(/[^a-z0-9-]+/gi, "-").replace(/^-+|-+$/g, "").toLowerCase() || "image";

const getMaxSize = (type) => (type === "icon" ? iconLimit : largeImageLimit);

const ensureUploadDir = async () => {
  await fs.mkdir(uploadDir, { recursive: true });
};

export const uploadImage = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "Image file is required" });
  }

  const uploadType = req.query.type === "icon" ? "icon" : "large";
  const maxSize = getMaxSize(uploadType);

  if (req.file.size > maxSize) {
    return res.status(400).json({
      message: `${uploadType === "icon" ? "Icon" : "Image"} uploads must be ${maxSize / 1024 / 1024}MB or smaller`
    });
  }

  await ensureUploadDir();

  const baseName = sanitizeBaseName(req.file.originalname);
  const timestamp = Date.now();

  if (req.file.mimetype === "image/svg+xml") {
    const filename = `${timestamp}-${baseName}.svg`;
    await fs.writeFile(path.join(uploadDir, filename), req.file.buffer);
    return res.status(201).json({
      message: "Uploaded successfully",
      path: `/uploads/${filename}`,
      optimized: false
    });
  }

  if (!rasterMimeTypes.has(req.file.mimetype)) {
    return res.status(400).json({ message: "Unsupported image format" });
  }

  const filename = `${timestamp}-${baseName}.webp`;
  await sharp(req.file.buffer)
    .rotate()
    .resize({
      width: uploadType === "icon" ? 512 : 1920,
      height: uploadType === "icon" ? 512 : 1920,
      fit: "inside",
      withoutEnlargement: true
    })
    .webp({ quality: 82, effort: 4 })
    .toFile(path.join(uploadDir, filename));

  res.status(201).json({
    message: "Uploaded and optimized successfully",
    path: `/uploads/${filename}`,
    optimized: true
  });
};

export const listUploadedImages = async (req, res) => {
  await ensureUploadDir();
  const files = await fs.readdir(uploadDir);
  const images = files
    .filter((file) => /\.(png|jpe?g|webp|svg)$/i.test(file))
    .map((file) => ({
      name: file,
      path: `/uploads/${file}`
    }))
    .sort((a, b) => b.name.localeCompare(a.name));

  res.json(images);
};
