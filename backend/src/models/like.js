import mongoose from "mongoose";

const likeSchema = mongoose.Schema({
    userId: { type: String, required: true },
    videoId: { type: String, required: true },
    isLike: { type: Boolean, required: true }
});

export default mongoose.model('Like', likeSchema);
