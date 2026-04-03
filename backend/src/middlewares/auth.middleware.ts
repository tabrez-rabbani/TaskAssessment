import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'

// add userId to Request type
declare global {
    namespace Express {
        interface Request {
            userId?: number
        }
    }
}

function authMiddleware(req: Request, res: Response, next: NextFunction): void {
    try {
        const authHeader = req.headers.authorization

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            res.status(401).json({ message: 'Access token is required' })
            return
        }

        const token = authHeader.split(' ')[1]

        const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as { id: number }

        req.userId = decoded.id

        next()
    } catch (error) {
        res.status(401).json({ message: 'Invalid or expired token' })
    }
}

export default authMiddleware
