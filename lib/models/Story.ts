import mongoose from 'mongoose'
// Register the User model for populate() in serverless.
// Vercel cold starts only register explicitly-imported models; without
// this side-effect import, Post.populate('userId') throws
// "Schema hasn't been registered for model User" and every post/clip
// renders as "Unknown User" on the client. User.ts imports no other
// model, so this cannot create a cycle.
import './User'


// Instagram-style stories — expire after 24h, viewed by list, single media per story.

const StorySchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    mediaUrl: { type: String, required: true },
    mediaType: { type: String, enum: ['image', 'video'], required: true },
    caption: { type: String, maxlength: 500, default: '' },
    duration: { type: Number, default: 5 }, // seconds to display
    viewedBy: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    expiresAt: { type: Date, required: true },
    createdAt: { type: Date, default: Date.now },
})

StorySchema.index({ userId: 1, createdAt: -1 })
StorySchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 })

export default mongoose.models.Story || mongoose.model('Story', StorySchema)
