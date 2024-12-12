import mongoose from "mongoose";

const likeSchema = mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    videoId: { type: mongoose.Schema.Types.ObjectId, ref: 'Video', required: true },
    isLike: { type: Boolean, required: true }
});

export default mongoose.model('Like', likeSchema);
