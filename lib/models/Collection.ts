import mongoose from 'mongoose'
// Register the User model for populate() in serverless.
// Vercel cold starts only register explicitly-imported models; without
// this side-effect import, Post.populate('userId') throws
// "Schema hasn't been registered for model User" and every post/clip
// renders as "Unknown User" on the client. User.ts imports no other
// model, so this cannot create a cycle.
import './User'


const CollectionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true, maxlength: 100 },
  coverPostId: { type: mongoose.Schema.Types.ObjectId, ref: 'Post' }, // first post in collection = cover
  postIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Post' }],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
}, { timestamps: true })

CollectionSchema.index({ userId: 1, createdAt: -1 })

export default mongoose.models.Collection || mongoose.model('Collection', CollectionSchema)
