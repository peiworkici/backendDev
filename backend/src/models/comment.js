import mongoose from 'mongoose';

const commentSchema = mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    videoId: { type: mongoose.Schema.Types.ObjectId, ref: 'Video', required: true },
    content: { type: String, required: true },
    addedAt: { type: Date, required: true },
});

export default mongoose.model('Comment', commentSchema);