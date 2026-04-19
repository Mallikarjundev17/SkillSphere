import express from 'express'
import User from '../models/User.js'
import { protect } from '../middleware/auth.js'

const router = express.Router()

router.get('/me', protect, async (req, res) => {
  try {
    const user = req.user.toObject()
    delete user.password
    res.json({ ...user, id: user._id.toString() })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.patch('/me', protect, async (req, res) => {
  try {
    const { name, phone, photoUrl, bio, skills, interestedFields } = req.body
    const user = req.user
    if (name !== undefined) user.name = name
    if (phone !== undefined) user.phone = phone
    if (photoUrl !== undefined) user.photoUrl = photoUrl
    if (bio !== undefined) user.bio = bio
    if (Array.isArray(skills)) user.skills = skills
    if (Array.isArray(interestedFields)) user.interestedFields = interestedFields
    await user.save()
    const obj = user.toObject()
    delete obj.password
    res.json({ ...obj, id: obj._id.toString() })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

export default router
