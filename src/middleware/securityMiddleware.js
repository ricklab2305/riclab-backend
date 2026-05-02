import { AdminActivityLog } from "../models/AdminActivityLog.js";

const buckets = new Map();

export const basicRateLimiter = (options = {}) => {
  const windowMs = options.windowMs || 60 * 1000;
  const max = options.max || 120;

  return (req, res, next) => {
    const key = `${req.ip}:${req.path}`;
    const now = Date.now();
    const current = buckets.get(key) || { count: 0, resetAt: now + windowMs };

    if (current.resetAt < now) {
      current.count = 0;
      current.resetAt = now + windowMs;
    }

    current.count += 1;
    buckets.set(key, current);

    if (current.count > max) {
      return res.status(429).json({ message: "Too many requests. Please try again shortly." });
    }

    next();
  };
};

export const sanitizeBody = (req, res, next) => {
  const sanitize = (value) => {
    if (typeof value === "string") {
      return value.replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "").trim();
    }
    if (Array.isArray(value)) return value.map(sanitize);
    if (value && typeof value === "object") {
      return Object.fromEntries(Object.entries(value).map(([key, child]) => [key, sanitize(child)]));
    }
    return value;
  };

  if (req.body) req.body = sanitize(req.body);
  next();
};

export const requireCaptchaIfConfigured = (req, res, next) => {
  if (!process.env.RECAPTCHA_SECRET) return next();

  if (!req.body?.captchaToken) {
    return res.status(400).json({ message: "Captcha verification is required" });
  }

  // Placeholder: wire Google reCAPTCHA verification here when live keys are available.
  next();
};

export const adminActivityLogger = async (req, res, next) => {
  res.on("finish", async () => {
    const isAdminMutation = req.user && req.path.startsWith("/admin") === false && ["POST", "PUT", "PATCH", "DELETE"].includes(req.method);
    if (!isAdminMutation || res.statusCode >= 400) return;

    try {
      await AdminActivityLog.create({
        user: req.user._id,
        action: `${req.method} ${req.originalUrl}`,
        entity: req.originalUrl.split("/")[2] || "api",
        entityId: req.params?.id || "",
        ip: req.ip
      });
    } catch (error) {
      // Activity logs should never block admin work.
    }
  });

  next();
};
