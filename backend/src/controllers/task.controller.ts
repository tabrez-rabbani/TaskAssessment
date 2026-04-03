import { Request, Response } from 'express'
import prisma from '../config/database'

// create task
async function createTask(req: Request, res: Response) {
    try {
        const userId = req.userId!
        const { title, description, status } = req.body

        if (!title) {
            res.status(400).json({ message: 'Title is required' })
            return
        }

        const task = await prisma.task.create({
            data: {
                title,
                description,
                status: status || 'pending',
                userId
            }
        })

        res.status(201).json({
            message: 'Task created successfully',
            task
        })

    } catch (error) {
        console.log(error)
        res.status(500).json({ message: 'Something went wrong' })
    }
}

// get all tasks with pagination, filter, search
async function getAllTasks(req: Request, res: Response) {
    try {
        const userId = req.userId!

        // pagination
        const page = parseInt(req.query.page as string) || 1
        const limit = parseInt(req.query.limit as string) || 10
        const skip = (page - 1) * limit

        // filter by status
        const status = req.query.status as string

        // search by title
        const search = req.query.search as string

        // build where condition
        const where: any = { userId }

        if (status) {
            where.status = status
        }

        if (search) {
            where.title = { contains: search }
        }

        const tasks = await prisma.task.findMany({
            where,
            skip,
            take: limit,
            orderBy: { createdAt: 'desc' }
        })

        const totalTasks = await prisma.task.count({ where })
        const totalPages = Math.ceil(totalTasks / limit)

        res.status(200).json({
            message: 'Tasks fetched successfully',
            tasks,
            pagination: {
                page,
                limit,
                totalTasks,
                totalPages
            }
        })

    } catch (error) {
        console.log(error)
        res.status(500).json({ message: 'Something went wrong' })
    }
}

// get single task by id
async function getTaskById(req: Request, res: Response) {
    try {
        const userId = req.userId!
        const taskId = Number(req.params.id)

        const task = await prisma.task.findFirst({
            where: { id: taskId, userId }
        })

        if (!task) {
            res.status(404).json({ message: 'Task not found' })
            return
        }

        res.status(200).json({
            message: 'Task fetched successfully',
            task
        })

    } catch (error) {
        console.log(error)
        res.status(500).json({ message: 'Something went wrong' })
    }
}

// update task
async function updateTask(req: Request, res: Response) {
    try {
        const userId = req.userId!
        const taskId = Number(req.params.id)
        const { title, description, status } = req.body

        const task = await prisma.task.findFirst({
            where: { id: taskId, userId }
        })

        if (!task) {
            res.status(404).json({ message: 'Task not found' })
            return
        }

        const updatedTask = await prisma.task.update({
            where: { id: taskId },
            data: {
                title: title || task.title,
                description: description !== undefined ? description : task.description,
                status: status || task.status
            }
        })

        res.status(200).json({
            message: 'Task updated successfully',
            task: updatedTask
        })

    } catch (error) {
        console.log(error)
        res.status(500).json({ message: 'Something went wrong' })
    }
}

// delete task
async function deleteTask(req: Request, res: Response) {
    try {
        const userId = req.userId!
        const taskId = Number(req.params.id)

        const task = await prisma.task.findFirst({
            where: { id: taskId, userId }
        })

        if (!task) {
            res.status(404).json({ message: 'Task not found' })
            return
        }

        await prisma.task.delete({
            where: { id: taskId }
        })

        res.status(200).json({
            message: 'Task deleted successfully'
        })

    } catch (error) {
        console.log(error)
        res.status(500).json({ message: 'Something went wrong' })
    }
}

// toggle task status (pending <-> completed)
async function toggleTask(req: Request, res: Response) {
    try {
        const userId = req.userId!
        const taskId = Number(req.params.id)

        const task = await prisma.task.findFirst({
            where: { id: taskId, userId }
        })

        if (!task) {
            res.status(404).json({ message: 'Task not found' })
            return
        }

        const newStatus = task.status === 'completed' ? 'pending' : 'completed'

        const updatedTask = await prisma.task.update({
            where: { id: taskId },
            data: { status: newStatus }
        })

        res.status(200).json({
            message: `Task marked as ${newStatus}`,
            task: updatedTask
        })

    } catch (error) {
        console.log(error)
        res.status(500).json({ message: 'Something went wrong' })
    }
}

export {
    createTask,
    getAllTasks,
    getTaskById,
    updateTask,
    deleteTask,
    toggleTask
}
