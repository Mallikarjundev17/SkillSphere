import mongoose from 'mongoose'

const hrProfileSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    name: { type: String, required: true },
    company: { type: String },
    role: { type: String },
    photoUrl: { type: String },
    skills: [{ type: String }],
    bio: { type: String },
  },
  { timestamps: true }
)

export default mongoose.model('HRProfile', hrProfileSchema)
