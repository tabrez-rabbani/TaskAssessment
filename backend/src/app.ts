import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import authRouter from './routes/auth.routes'
import taskRouter from './routes/task.routes'

const app = express()

app.use(express.json())
app.use(cors({ origin: 'http://localhost:3000', credentials: true }))
app.use(cookieParser())

// routes
app.use('/auth', authRouter)
app.use('/tasks', taskRouter)

export default app
