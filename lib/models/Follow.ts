import mongoose from 'mongoose'
// Register the User model for populate() in serverless.
// Vercel cold starts only register explicitly-imported models; without
// this side-effect import, Post.populate('userId') throws
// "Schema hasn't been registered for model User" and every post/clip
// renders as "Unknown User" on the client. User.ts imports no other
// model, so this cannot create a cycle.
import './User'


const FollowSchema = new mongoose.Schema({
    followerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    followingId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
}, { timestamps: true })

FollowSchema.index({ followerId: 1, followingId: 1 }, { unique: true })
FollowSchema.index({ followingId: 1 })

export default mongoose.models.Follow || mongoose.model('Follow', FollowSchema)
