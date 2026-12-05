import { Router } from "express";
import userRoutes from "./user.js";

const router = Router();

router.get("/", (_req, res) => {
  res.status(200).json({ message: "Welcome to the API" });
});

router.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok", uptime: process.uptime() });
});

router.use("/users", userRoutes);

export default router;
