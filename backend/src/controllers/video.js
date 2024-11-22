import Video from '../models/video.js';
import History from '../models/history.js';

const getAllVideo = async (req, res) => { 
    try {
        const video = await Video.find();
        res.json({video});
    } catch (error) {
        res.status(500).json({ error: "Failed to get the video",error });
    }
}

const getVideo = async (req, res) => {
    try {
        if(!req.params.videoId){
            return res.status(400).json({error: "Missing parameters: You must provide a videoId"});
        }
        const videoId = req.params.videoId;
        const video = await Video.findById(videoId);
        //add the video to the history
        const userId = req.auth.userId;
        const newHistory = new History({
            userId: userId,
            videoId: videoId,
            watchedAt: new Date()
        });
        await newHistory.save();
        //incrementer le nombre de vue de la video
        await Video.updateOne({_id: videoId},{$inc: {viewed: 1}});
        res.json({video});
    } catch (error) {
        res.status(500).json({ error: "Failed to get the video",error });
    }
}

export default { getAllVideo, getVideo };