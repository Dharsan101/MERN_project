import express from 'express'
import { auth } from '../middleware/auth.js'

const router = express.Router()

// Placeholder routes - implement controllers as needed
router.use(auth)

router.get('/', (req, res) => res.json({ message: 'list projects - implement controller' }))
router.post('/', (req, res) => res.json({ message: 'create project - implement controller' }))

export default router
