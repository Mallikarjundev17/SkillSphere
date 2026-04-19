import express from 'express'
import Skill from '../models/Skill.js'
import { protect } from '../middleware/auth.js'

const router = express.Router()

router.get('/', protect, async (req, res) => {
  try {
    const skills = await Skill.find().lean()
    res.json(
      skills.map((s) => ({
        ...s,
        id: s._id.toString(),
      }))
    )
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

export default router
