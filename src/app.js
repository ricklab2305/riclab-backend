import "express-async-errors";
import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import path from "path";
import apiRoutes from "./routes/index.js";
import { errorHandler, notFound } from "./middleware/errorMiddleware.js";
import { adminActivityLogger, basicRateLimiter, sanitizeBody } from "./middleware/securityMiddleware.js";

dotenv.config();

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL?.split(",") || "*",
    credentials: true
  })
);
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(basicRateLimiter());
app.use(sanitizeBody);
app.use(adminActivityLogger);
app.use("/uploads", express.static(path.resolve("uploads")));

app.get("/api/health", (req, res) => {
  res.json({ message: "RICLAB API running" });
});

app.use("/api", apiRoutes);
app.use(notFound);
app.use(errorHandler);

export default app;
