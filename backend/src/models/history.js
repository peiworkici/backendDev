import mongoose from 'mongoose';

const historySchema = mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    videoId: { type: mongoose.Schema.Types.ObjectId, ref: 'Video', required: true },
    watchedAt: { type: Date, required: true },
});

export default mongoose.model('History', historySchema);