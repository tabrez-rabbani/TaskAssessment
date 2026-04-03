import { Router, Request, Response } from 'express'
import authMiddleware from '../middlewares/auth.middleware'
import { createTask, getAllTasks, getTaskById, updateTask, deleteTask, toggleTask } from '../controllers/task.controller'

const taskRouter = Router()

// all task routes are protected
taskRouter.use(authMiddleware)

// create task
taskRouter.post('/', (req: Request, res: Response) => {
    createTask(req, res)
})

// get all tasks (with pagination, filter, search)
taskRouter.get('/', (req: Request, res: Response) => {
    getAllTasks(req, res)
})

// get single task
taskRouter.get('/:id', (req: Request, res: Response) => {
    getTaskById(req, res)
})

// toggle task status
taskRouter.patch('/:id/toggle', (req: Request, res: Response) => {
    toggleTask(req, res)
})

// update task
taskRouter.patch('/:id', (req: Request, res: Response) => {
    updateTask(req, res)
})

// delete task
taskRouter.delete('/:id', (req: Request, res: Response) => {
    deleteTask(req, res)
})

export default taskRouter
