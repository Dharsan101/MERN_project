import express from 'express'
import { auth } from '../middleware/auth.js'
import Task from '../models/Task.js'

const router = express.Router()
router.use(auth)

router.get('/', async (req, res) => {
  try {
    const tasks = await Task.find({ createdBy: req.userId }).sort({ createdAt: -1 })
    res.json(tasks)
  } catch (err) {
    console.error('Fetch tasks error', err)
    res.status(500).json({ error: 'Unable to retrieve tasks' })
  }
})

router.post('/', async (req, res) => {
  try {
    const { title, assignee, priority, status, description, project } = req.body

    if (!title || !title.trim()) {
      return res.status(400).json({ error: 'Task title is required' })
    }

    const task = new Task({
      title: title.trim(),
      description: description || '',
      project: project || undefined,
      assignee: assignee || undefined,
      priority: priority || 'medium',
      status: status || 'todo',
      createdBy: req.userId,
    })

    await task.save()
    res.status(201).json(task)
  } catch (err) {
    console.error('Create task error', err)
    res.status(500).json({ error: 'Unable to create task' })
  }
})

export default router
