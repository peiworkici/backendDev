import Tag from '../models/tag.js';
import Video from '../models/video.js';

const getTags = async (req, res) => {
    try {
        const tags = await Tag.find();
        res.json({tags});
    } catch (error) {
        res.status(500).json({ error: "Failed to get the tags",error });
    }
}

const getVideoTags = async (req, res) => {
    try {
        if(!req.params.videoId){
            return res.status(400).json({error: "Missing parameters: You must provide a videoId"});
        }
        const videoId = req.params.videoId;
        const video = await Video.findById(videoId);
        if(!video){
            return res.status(404).json({error: "Video not found"});
        }
        res.json({tags: video.tags});

    } catch (error) {
        res.status(500).json({ error: "Failed to get the tags",error });
    }
}
export default { getTags, getVideoTags };