import { Router } from "express";
import { env } from "../config/env.js";
import jwt from "jsonwebtoken"
import { isAuthorized } from "../middlewares/authentication.js"

const router = Router();

router.use(isAuthorized)
router.get("/", isAuthorized, (req, res) => {
    console.log(req.user);
    res.status(200).json({ message: "access granted" })
})


export default router; 