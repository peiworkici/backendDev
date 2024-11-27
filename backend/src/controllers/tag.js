import Tag from '../models/tag.js';
import Video from '../models/video.js';

const getTags = async (req, res) => {
    try {
        const tags = await Tag.find();
        res.json({ tags: tags.map(tag => tag.name) });  
    } catch (error) {
        res.status(500).json({ error: "Failed to get the tags",error });
    }
}

const getTag = async (req, res) => {
    try {
        if(!req.params.tagId){
            return res.status(400).json({error: "Missing parameters: You must provide a tagId"});
        }
        const tagId = req.params.tagId;
        const tag = await Tag.findById(tagId);
        res.json({tag});
    } catch (error) {
        res.status(500).json({ error: "Failed to get the tag",error });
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
        const result = [];
        for(let i = 0; i < video.tags.length; i++){
            const tag = await Tag.findById(video.tags[i]);
            result.push(tag.name);
        }
        res.json({ tags: result });
    } catch (error) {
        res.status(500).json({ error: "Failed to get the tags",error });
    }
}
export default { getTags, getVideoTags, getTag};