import type { NextFunction, Request, Response } from "express";
import { env } from "../config/env.js";
import jwt from "jsonwebtoken"
import { AuthUser } from "../types/auth.js";



export const isAuthorized = (req: Request, res: Response, next: NextFunction) => {
    const token = req.headers.authorization?.split(" ")[1] as string;
    try {
        const user = jwt.verify(token, env.JWT_SECRET) as AuthUser
        if (user.role !== "admin") {
            res.status(403).json({ message: "Unauthorized" })
            return;
        }
        req.user = user;
        next();
    } catch {
        res.status(401).json({ message: "Token invalid, sign up" })
    }
}




