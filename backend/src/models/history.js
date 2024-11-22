import mongoose from 'mongoose';

const historySchema = mongoose.Schema({
    userId: { type: String, required: true },
    videoId: { type: String, required: true },
    watchedAt: { type: Date, required: true },
});

export default mongoose.model('History', historySchema);