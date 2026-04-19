import express from 'express'
import Message from '../models/Message.js'
import Notification from '../models/Notification.js'
import { protect } from '../middleware/auth.js'

const router = express.Router()

function getConversationId(id1, id2) {
  return [String(id1), String(id2)].sort().join('-')
}

router.get('/conversation/:otherId', protect, async (req, res) => {
  try {
    const cid = getConversationId(String(req.user._id), req.params.otherId)
    const messages = await Message.find({ conversationId: cid })
      .sort({ createdAt: 1 })
      .lean()
    res.json(
      messages.map((m) => ({
        id: m._id.toString(),
        from: m.from?.toString(),
        to: m.to?.toString(),
        text: m.text,
        createdAt: m.createdAt?.getTime?.(),
      }))
    )
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.post('/send', protect, async (req, res) => {
  try {
    const { to, text } = req.body
    if (!to || !text?.trim()) {
      return res.status(400).json({ message: 'Recipient and text required' })
    }
    const cid = getConversationId(String(req.user._id), String(to))
    const msg = await Message.create({
      conversationId: cid,
      from: req.user._id,
      to: String(to),
      text: text.trim(),
    })
    // Create notification for recipient
    try {
      await Notification.create({
        userId: to,
        type: 'message',
        message: `${req.user.name || 'Someone'} sent you a message`,
        meta: {
          fromId: req.user._id.toString(),
          fromName: req.user.name || '',
        },
      })
    } catch (e) {
      // Notification failure should not break messaging
      // eslint-disable-next-line no-console
      console.error(e)
    }
    res.status(201).json({
      id: msg._id.toString(),
      from: msg.from?.toString(),
      to: msg.to?.toString(),
      text: msg.text,
      createdAt: msg.createdAt?.getTime?.(),
    })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

export default router
