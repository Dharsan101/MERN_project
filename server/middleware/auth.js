import jwt from 'jsonwebtoken'

export const auth = (req, res, next) => {
  try {
    const header = req.headers.authorization || ''
    const token = header.replace('Bearer ', '')
    if (!token) return res.status(401).json({ error: 'No token provided' })
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    req.userId = decoded.id
    next()
  } catch (err) {
    return res.status(401).json({ error: 'Invalid token' })
  }
}
