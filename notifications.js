import express from 'express'
import Notification from '../models/Notification.js'
import { protect } from '../middleware/auth.js'

const router = express.Router()

// Get notifications for the current user
router.get('/', protect, async (req, res) => {
  try {
    const notifications = await Notification.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .lean()

    res.json(
      notifications.map((n) => ({
        id: n._id.toString(),
        type: n.type,
        message: n.message,
        read: !!n.read,
        createdAt: n.createdAt?.getTime?.() || new Date(n.createdAt).getTime(),
        meta: n.meta || {},
      }))
    )
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// Mark a single notification as read
router.patch('/:id/read', protect, async (req, res) => {
  try {
    const notification = await Notification.findOne({
      _id: req.params.id,
      userId: req.user._id,
    })
    if (!notification) {
      return res.status(404).json({ message: 'Notification not found' })
    }
    notification.read = true
    await notification.save()
    res.json({ id: notification._id.toString(), read: true })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// Mark all notifications as read for the current user
router.patch('/read-all', protect, async (req, res) => {
  try {
    await Notification.updateMany(
      { userId: req.user._id, read: { $ne: true } },
      { $set: { read: true } }
    )
    res.json({ success: true })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

export default router

