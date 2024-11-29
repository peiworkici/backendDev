import Tag from '../models/tag.js';
import Video from '../models/video.js';

const getTags = async (req, res) => {
    try {
        const tags = await Tag.find();
        //res.json({ tags: tags.map(tag => tag.name) });  
        res.json({ tags: tags });
    } catch (error) {
        res.status(500).json({ error: error, message: "Failed to get the tags" });
    }
}

const getTag = async (req, res) => {
    try {
        // verifier si le tagId est vide ou juste des espaces

        if (!req.params.tagId || req.params.tagId.trim() === "") {
            return res.status(400).json({error: "Missing parameters: You must provide a tagId"});
        }
        const tagId = req.params.tagId;
        const tag = await Tag.findById(tagId);
        if (!tag) {
            return res.status(404).json( {error: "Tag not found"});
        }
        res.json({tag});
    } catch (error) {
        res.status(500).json({ error: error, message: "Failed to get the tag" });
    }
}

const getVideoTags = async (req, res) => {
    try {
        if(!req.params.videoId || req.params.videoId.trim() === "") {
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
        res.status(500).json({ error: error, message: "Failed to get the video tags" });
    }
}
export default { getTags, getVideoTags, getTag};