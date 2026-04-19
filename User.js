import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'

const userSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    phone: { type: String, trim: true },
    password: { type: String },
    photoUrl: { type: String, default: '' },
    bio: { type: String, default: '' },
    skills: [{ type: String }],
    interestedFields: [{ type: String }],
    role: { type: String, enum: ['user', 'hr', 'manager'], default: 'user' },
    isVerified: { type: Boolean, default: false },
  },
  { timestamps: true }
)

userSchema.pre('save', async function (next) {
  if (!this.isModified('password') || !this.password) return next()
  this.password = await bcrypt.hash(this.password, 10)
  next()
})

userSchema.methods.comparePassword = async function (candidate) {
  return bcrypt.compare(candidate, this.password || '')
}

export default mongoose.model('User', userSchema)
