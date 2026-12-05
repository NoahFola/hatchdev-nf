import { Router } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js"
const router = Router()



const users = [
    { id: 1, name: "ada", email: "ada@gmail.com", password: "1234", role: "student" },
    { id: 2, name: "isreal", email: "isreal@yahoo.com", password: "3456", role: "student" },
    { id: 3, name: "Noah", email: "noah@noah.com", password: "very-strng-password", role: "admin" }
]
router.post("/login", (req, res) => {
    const { email, password } = req.body;
    const user = users.find((u) => u.email === email && u.password === password);

    if (!user) {
        res.status(401).json({ message: "user not signed in" });
        return;
    }

    const token = jwt.sign({ id: user.id, role: user.role }, env.JWT_SECRET, { expiresIn: "1h" })
    res.json({ token });
})


export default router;