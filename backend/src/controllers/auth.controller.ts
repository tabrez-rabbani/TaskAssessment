import { Request, Response } from 'express'
import prisma from '../config/database'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

// register
async function registerController(req: Request, res: Response) {
    try {
        const { username, email, password } = req.body

        if (!username || !email || !password) {
            res.status(400).json({ message: 'All fields are required' })
            return
        }

        // check if user already exists
        const existingUser = await prisma.user.findFirst({
            where: {
                OR: [{ email }, { username }]
            }
        })

        if (existingUser) {
            res.status(409).json({
                message: existingUser.email === email
                    ? 'User already exists with this email'
                    : 'Username already taken'
            })
            return
        }

        // hash password
        const hashedPassword = await bcrypt.hash(password, 10)

        // create user
        const user = await prisma.user.create({
            data: {
                username,
                email,
                password: hashedPassword
            }
        })

        // generate tokens
        const accessToken = jwt.sign(
            { id: user.id },
            process.env.JWT_SECRET as string,
            { expiresIn: '15m' }
        )

        const refreshToken = jwt.sign(
            { id: user.id },
            process.env.REFRESH_SECRET as string,
            { expiresIn: '7d' }
        )

        // save refresh token in db
        await prisma.user.update({
            where: { id: user.id },
            data: { refreshToken }
        })

        // set refresh token in cookie
        res.cookie('refreshToken', refreshToken, {
            httpOnly: true,
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
        })

        res.status(201).json({
            message: 'User registered successfully',
            user: {
                id: user.id,
                username: user.username,
                email: user.email
            },
            accessToken
        })

    } catch (error) {
        console.log(error)
        res.status(500).json({ message: 'Something went wrong' })
    }
}

// login
async function loginController(req: Request, res: Response) {
    try {
        const { email, password } = req.body

        if (!email || !password) {
            res.status(400).json({ message: 'Email and password are required' })
            return
        }

        const user = await prisma.user.findUnique({ where: { email } })

        if (!user) {
            res.status(404).json({ message: 'User not found with this email' })
            return
        }

        const isPasswordValid = await bcrypt.compare(password, user.password)

        if (!isPasswordValid) {
            res.status(401).json({ message: 'Invalid password' })
            return
        }

        // generate tokens
        const accessToken = jwt.sign(
            { id: user.id },
            process.env.JWT_SECRET as string,
            { expiresIn: '15m' }
        )

        const refreshToken = jwt.sign(
            { id: user.id },
            process.env.REFRESH_SECRET as string,
            { expiresIn: '7d' }
        )

        // save refresh token
        await prisma.user.update({
            where: { id: user.id },
            data: { refreshToken }
        })

        res.cookie('refreshToken', refreshToken, {
            httpOnly: true,
            maxAge: 7 * 24 * 60 * 60 * 1000
        })

        res.status(200).json({
            message: 'Login successful',
            user: {
                id: user.id,
                username: user.username,
                email: user.email
            },
            accessToken
        })

    } catch (error) {
        console.log(error)
        res.status(500).json({ message: 'Something went wrong' })
    }
}

// refresh token
async function refreshController(req: Request, res: Response) {
    try {
        const token = req.cookies.refreshToken

        if (!token) {
            res.status(401).json({ message: 'Refresh token not found' })
            return
        }

        const decoded = jwt.verify(token, process.env.REFRESH_SECRET as string) as { id: number }

        const user = await prisma.user.findUnique({ where: { id: decoded.id } })

        if (!user || user.refreshToken !== token) {
            res.status(401).json({ message: 'Invalid refresh token' })
            return
        }

        // generate new access token
        const accessToken = jwt.sign(
            { id: user.id },
            process.env.JWT_SECRET as string,
            { expiresIn: '15m' }
        )

        res.status(200).json({
            message: 'Token refreshed successfully',
            accessToken
        })

    } catch (error) {
        res.status(401).json({ message: 'Invalid or expired refresh token' })
    }
}

// logout
async function logoutController(req: Request, res: Response) {
    try {
        const token = req.cookies.refreshToken

        if (token) {
            const decoded = jwt.verify(token, process.env.REFRESH_SECRET as string) as { id: number }

            // remove refresh token from db
            await prisma.user.update({
                where: { id: decoded.id },
                data: { refreshToken: null }
            })
        }

        res.clearCookie('refreshToken')
        res.status(200).json({ message: 'Logged out successfully' })

    } catch (error) {
        res.clearCookie('refreshToken')
        res.status(200).json({ message: 'Logged out successfully' })
    }
}

export {
    registerController,
    loginController,
    refreshController,
    logoutController
}
