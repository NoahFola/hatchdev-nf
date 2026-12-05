export type Role = "student" | "admin"

export type AuthUser = { id: number; role: Role }

declare global {
    namespace Express {
        interface Request {
            user?: AuthUser
        }
    }
}