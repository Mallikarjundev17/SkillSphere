import mongoose from 'mongoose'

const messageSchema = new mongoose.Schema(
  {
    conversationId: { type: String, required: true, index: true },
    from: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    to: { type: String, required: true },
    text: { type: String, required: true },
  },
  { timestamps: true }
)

export default mongoose.model('Message', messageSchema)
