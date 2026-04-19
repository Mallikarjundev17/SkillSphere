import mongoose from 'mongoose'

const skillSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    role: { type: String },
    level: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'] },
    category: { type: String, enum: ['Technical', 'Creative'] },
    description: { type: String },
    imageUrl: { type: String },
    tags: [{ type: String }],
  },
  { timestamps: true }
)

export default mongoose.model('Skill', skillSchema)
