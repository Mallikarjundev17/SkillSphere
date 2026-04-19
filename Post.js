import mongoose from 'mongoose'

const postSchema = new mongoose.Schema(
  {
    authorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    authorName: { type: String, required: true },
    authorPhotoUrl: { type: String, default: '' },
    authorEmail: { type: String, default: '' },
    authorPhone: { type: String, default: '' },
    title: { type: String, required: true },
    bio: { type: String, default: '' },
    skills: [{ type: String }],
    mediaUrl: { type: String, default: '' },
    mediaType: { type: String, enum: ['image', 'video', ''], default: '' },
    likes: { type: Number, default: 0 },
    likedBy: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  },
  { timestamps: true }
)

export default mongoose.model('Post', postSchema)
