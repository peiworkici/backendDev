import Video from '../models/video.js';
import History from '../models/history.js';
import Like from '../models/like.js';
import Tag from '../models/tag.js';

const getVideos = async (req, res) => {
    try {
        let videos = await Video.find();
        if (req.query.sort) {
            if (req.query.sort === "popular") {
                videos.sort((a, b) => b.numOfView - a.numOfView);
            } else if (req.query.sort === "recent") {
                videos.sort((a, b) => new Date(b.addedAt) - new Date(a.addedAt));
            }
        }
        if (req.query.tagName) {
            const name = req.query.tagName;
            const tag = await Tag.findOne({ name: name });
            videos = videos.filter(video => video.tags.includes(tag._id));
        }
        if (req.query.search) {
            videos = videos.filter(video => video.name.includes(req.query.search));
        }
        const result = videos.map(video => {
            return {
                id: video._id,
                name: video.name,
                numOfView: video.numOfView,
            };
        });
        res.json({ result });
    } catch (error) {
        res.status(500).json({ error: error, message: "Failed to get the videos" });
    }
};

const getVideo = async (req, res) => {
    try {
        if (!req.params.videoId || req.params.videoId.trim() === "") {
            return res.status(400).json({ error: "Missing parameters: You must provide a videoId" });
        }
        const videoId = req.params.videoId;
        const video = await Video.findById(videoId);
        if (!video) {
            return res.status(404).json({ error: "Video not found" });
        }
        //add the video to the history
        //make sure that we retains only the 20 most recent watched video by the user in the history collection
        const userId = req.auth.userId;
        const history = await History.find({ userId: userId });
        if (history.length >= 20) {
            history.sort((a, b) => new Date(a.watchedAt) - new Date(b.watchedAt));
            await History.deleteOne({ _id: history[0]._id });
        }
        const newHistory = new History({
            userId: userId,
            videoId: videoId,
            watchedAt: new Date()
        });
        await newHistory.save();
        //incrementer le nombre de vue de la video
        await Video.updateOne({ _id: videoId }, { $inc: { numOfView: 1 } });
        res.json({ video });
    } catch (error) {
        res.status(500).json({ message: "Failed to get the video", error: error }); 
    }
};

//get the liked videos of a user
const getLikedVideo = async (req, res) => {
    try {
        if (!req.query.isLike) {
            return res.status(400).json({ error: "Missing parameters: You must provide isLike in the query" });
        }
        const userId = req.auth.userId;
        const isLike = req.query.isLike;
        const likedVideos = await Like.find({ userId: userId, isLike: isLike });
        const result = likedVideos.map(like => {
            return {
                id: like.videoId,
                isLike: like.isLike
            };
        });
        res.json({ videos: result });
    } catch (error) {
        res.status(500).json({ message: "Failed to get the liked videos", error: error });
    }
};

//get number of like or dislike of a video
const getLike = async (req, res) => {
    try {
        if (!req.params.videoId || req.params.videoId.trim() === "") {
            return res.status(400).json({ error: "Missing parameters: You must provide a videoId" });
        }
        const videoId = req.params.videoId;
        const isLike = req.query.isLike;
        const video = await Video.findById(videoId);
        if (!video) {
            return res.status(404).json({ error: "Video not found" });
        }
        if (isLike === "true") {
            res.json({ numOfLike: video.numOfLike });
        } else {
            res.json({ numOfDislike: video.numOfDislike });
        }
    } catch (error) {
        res.status(500).json({ error: error, message: "Failed to get the number of like" });
    }
};

const getViews = async (req, res) => {
    try {
        if (!req.params.videoId) {
            return res.status(400).json({ error: "Missing parameters: You must provide a videoId" });
        }
        const videoId = req.params.videoId;
        const video = await Video.findById(videoId);
        if (!video) {
            return res.status(404).json({ error: "Video not found" });
        }
        res.json({ numOfView: video.numOfView });
    } catch (error) {
        res.status(500).json({ error: error, message: "Failed to get the number of view" });
    }
};

const addLike = async (req, res) => {
    try {
        if (!req.params.videoId || !( "isLike" in req.body)) {
            return res.status(400).json({ error: "Missing parameters: You must provide a videoId and isLike in the body" });
        }
        const userId = req.auth.userId;
        const videoId = req.params.videoId;
        const isLike = req.body.isLike;
        const video = await Video.findById(videoId);
        if (!video) {
            return res.status(404).json({ error: "Video not found" });
        }
        const newLike = new Like({
            userId: userId,
            videoId: videoId,
            isLike: isLike,
        });
        await newLike.save();
        if (isLike === true) {
            await Video.updateOne({ _id: videoId }, { $inc: { numOfLike: 1 } });
        } else {
            await Video.updateOne({ _id: videoId }, { $inc: { numOfDislike: 1 } });
        }
        res.status(201).json({ message: "Like/Dislike added successfully" });
    } catch (error) {
        res.status(500).json({ error: error, message: "Failed to add the like" });
    }
};


export default {
    getVideos,
    getVideo,
    getLikedVideo,
    getLike,
    getViews,
    addLike
};