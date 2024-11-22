import mongoose from "mongoose";

const commentSchema = mongoose.Schema({
    userId: { type: String, required: true },
    videoId: { type: String, required: true },
    content: { type: String, required: true },
    addedAt: { type: Date, required: true },
});

export default mongoose.model('Comment', commentSchema);