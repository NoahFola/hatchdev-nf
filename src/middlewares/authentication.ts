import type { NextFunction, Request, Response } from "express";
import { env } from "../config/env.js";
import jwt from "jsonwebtoken"




export const isAuthorized = (req: Request, res: Response, next: NextFunction) => {
    const token = req.headers.authorization?.split(" ")[1] as string;
    try {
        const user = jwt.verify(token, env.JWT_SECRET) as { id: number, role: string }
        if (user.role !== "admin") {
            res.status(403).json({ message: "Unauthorized" })
            return;
        }
        next();
    } catch {
        res.status(401).json({ message: "Token invalid, sign up" })
    }
}




