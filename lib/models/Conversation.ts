import mongoose from 'mongoose'
// Register the User model for populate() in serverless.
// Vercel cold starts only register explicitly-imported models; without
// this side-effect import, Post.populate('userId') throws
// "Schema hasn't been registered for model User" and every post/clip
// renders as "Unknown User" on the client. User.ts imports no other
// model, so this cannot create a cycle.
import './User'


// Direct-message conversation between 2 participants.
// For group chats in the future, change `participants` to allow >2.

const MessageSchema = new mongoose.Schema({
    senderId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    text: { type: String, maxlength: 2000, default: '' },
    mediaUrl: { type: String, default: '' },
    mediaType: { type: String, enum: ['image', 'video', 'text'], default: 'text' },
    readBy: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    createdAt: { type: Date, default: Date.now },
}, { timestamps: true })

const ConversationSchema = new mongoose.Schema({
    participants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }],
    messages: [MessageSchema],
    lastMessageAt: { type: Date, default: Date.now },
    lastMessageText: { type: String, default: '' },
}, { timestamps: true })

ConversationSchema.index({ participants: 1 })
ConversationSchema.index({ lastMessageAt: -1 })

export default mongoose.models.Conversation || mongoose.model('Conversation', ConversationSchema)
