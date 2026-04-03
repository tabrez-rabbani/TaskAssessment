import { Router, Request, Response } from 'express'
import { registerController, loginController, refreshController, logoutController } from '../controllers/auth.controller'

const authRouter = Router()

// user register
authRouter.post('/register', (req: Request, res: Response) => {
    registerController(req, res)
})

// user login
authRouter.post('/login', (req: Request, res: Response) => {
    loginController(req, res)
})

// refresh access token
authRouter.post('/refresh', (req: Request, res: Response) => {
    refreshController(req, res)
})

// user logout
authRouter.post('/logout', (req: Request, res: Response) => {
    logoutController(req, res)
})

export default authRouter
