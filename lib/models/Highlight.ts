import mongoose from 'mongoose'
// Register the User model for populate() in serverless.
// Vercel cold starts only register explicitly-imported models; without
// this side-effect import, Post.populate('userId') throws
// "Schema hasn't been registered for model User" and every post/clip
// renders as "Unknown User" on the client. User.ts imports no other
// model, so this cannot create a cycle.
import './User'


const HighlightSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true, maxlength: 50 },
  coverImage: { type: String, default: '' },  // Cloudinary URL (first story's media)
  stories: [{
    mediaUrl: String,
    mediaType: { type: String, enum: ['image', 'video'] },
    caption: { type: String, default: '' },
    createdAt: Date,
  }],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
}, { timestamps: true })

HighlightSchema.index({ userId: 1, createdAt: -1 })

export default mongoose.models.Highlight || mongoose.model('Highlight', HighlightSchema)
