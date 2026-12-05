import { Router } from "express";
import userRoutes from "./user.js";
import authRoutes from "./auth.js";
import adminRoutes from "./admin.js";

const router = Router();

router.get("/", (_req, res) => {
  res.status(200).json({ message: "Welcome to the API" });
});

router.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok", uptime: process.uptime() });
});

router.use("/users", userRoutes);
router.use("/auth", authRoutes);
router.use("/admin", adminRoutes);

export default router;
