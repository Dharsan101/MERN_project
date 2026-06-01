import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import { MongoMemoryServer } from 'mongodb-memory-server'

import authRoutes from './routes/authRoutes.js'
import projectRoutes from './routes/projectRoutes.js'
import taskRoutes from './routes/taskRoutes.js'

dotenv.config()

const app = express()
app.use(express.json())
app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:5173' }))

// Routes (registered before DB connection so middleware/controllers can be attached)
app.use('/api/auth', authRoutes)
app.use('/api/projects', projectRoutes)
app.use('/api/tasks', taskRoutes)

app.get('/api/health', (req, res) => res.json({ status: 'ok' }))

async function start() {
  let mongoUri = process.env.MONGODB_URI
  let mongod

  if (!mongoUri) {
    console.warn('MONGODB_URI not set — starting in-memory MongoDB for development')
    mongod = await MongoMemoryServer.create()
    mongoUri = mongod.getUri()
  }

  try {
    await mongoose.connect(mongoUri)
    console.log('✅ MongoDB connected')
  } catch (err) {
    console.error('MongoDB connection error:', err.message)
    process.exit(1)
  }

  const PORT = process.env.PORT || 5000
  app.listen(PORT, () => console.log(`Server listening on port ${PORT}`))
}

start().catch(err => {
  console.error('Failed to start server:', err)
  process.exit(1)
})
