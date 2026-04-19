import mongoose from 'mongoose'

const notificationSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    type: { type: String, enum: ['like', 'message'], required: true },
    message: { type: String, required: true },
    read: { type: Boolean, default: false },
    meta: { type: Object },
  },
  { timestamps: true }
)

export default mongoose.model('Notification', notificationSchema)

