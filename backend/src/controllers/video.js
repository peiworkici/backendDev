import Video from '../models/video.js'
import History from '../models/history.js'
import Like from '../models/like.js'
import Tag from '../models/tag.js'

//get all videos
const getallVideos = async (req, res) => {
    try {
        let videos = await Video.find();
        res.status(200).json({videos});
    } catch (error) {
        res.status(500).json({ error: "Failed to get the videos",error });
    }
}


const getVideos = async (req, res) => {
    try {
        let videos = await Video.find();
        if (req.query.sort) {
            console.log("sort");    
            if(req.query.sort === "popular"){
                console.log("pop sort");    

                videos.sort((a, b) => b.numOfView - a.numOfView);
            }else if(req.query.sort === "recent"){
                videos.sort((a, b) => b.createdAt - a.createdAt);
            }
        }
        if (req.query.tagName) {
            console.log("tag");
            const name = req.query.tagName;
            const tag = await Tag.findOne({name: name});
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
            }
        });
        res.json({result});

    } catch (error) {
        res.status(500).json({ error: "Failed to get the videos",error });
    }  
}
const addVideo = (req, res, next) =>{
    if (!req.body.name || !req.body.description || !req.body.url ) {
        return res.status(400).json({ error: 'Missing parameters' });
      }
    const video = new Video({
        name : req.body.name,
        description : req.body.description,
        numOfLike : req.body.numOfLike,
        numOfDislike: req.body.numOfDislike,
        numOfView: req.body.numOfView,
        url: req.body.url,
        addedAt: new Date(),
        tags: req.body.tags || []
    });
    video.save()
        .then( () => res.status(201).json({ message : "Video created"}) )
        .catch( error => res.status(400).json({error})  )
}
// const getVideo = (req, res, next) => {
//     if (!req.body._id ) {
//         return res.status(400).json({ error: 'Missing parameters' });
//     }
    
//     const videoId = req.params.videoId
//     Video.find({"_id" : videoId})
//         .then( (video) => res.status(200).json( video ))
//         .catch(err => res.status(400).json({err}))

// }


const deleteVideo = async (req, res) => { 
    try {
        if(!req.params.videoId){
            return res.status(400).json({error: "Missing parameters: You must provide a videoId"});
        }
        const videoId = req.params.videoId;
        await Video.deleteOne({_id: videoId});
        res.status(200).json({message: "Video deleted successfully"});
    } catch (error) {
        res.status(500).json({ error: "Failed to delete the video",error });
    }
}


const getVideo = async (req, res) => {
    try {
        if(!req.params.videoId){
            return res.status(400).json({error: "Missing parameters: You must provide a videoId"});
        }
        const videoId = req.params.videoId;
        const video = await Video.findById(videoId);
        if(!video){
            return res.status(404).json({error: "Video not found"});
        }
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

const getTag = (req, res) => {}


const getLikedVideo = async (req, res) => {
    try {
        if(!req.query.isLike){
            return res.status(400).json({error: "Missing parameters: You must provide isLike in the query"});
        }
        const userId = req.auth.userId;
        const isLike = req.query.isLike;
        const likedVideos = await Like.find({userId: userId, isLike: isLike});
        const result = likedVideos.map(like => {
            return {
                id: like.videoId,
                isLike: like.isLike
            }
        });
        res.json({videos: result});
    } catch (error) {
        res.status(500).json({ error: "Failed to get the liked videos",error });
    }
}

//get number of like or dislike of a video . like has a query param true and false for dislike
const getLike = async (req, res) => { 
    try {
        if(!req.params.videoId){
            return res.status(400).json({error: "Missing parameters: You must provide a videoId"});
        }
        const videoId = req.params.videoId;
        const like = req.query.isLike;
        const video = await Video.findById(videoId);
        if(!video){
            return res.status(404).json({error: "Video not found"});
        }
        if (like === 'true') {
            res.json({numOfLike: video.numOfLike});
        } else {
            res.json({numOfDislike: video.numOfDislike});
        }
    } catch (error) {
        res.status(500).json({ error: "Failed to get the number of like",error });
    }
}
const getViews = async (req, res) => {
    try {
        if(!req.params.videoId){
            return res.status(400).json({error: "Missing parameters: You must provide a videoId"});
        }
        const videoId = req.params.videoId;
        const video = await Video.findById(videoId);
        if(!video){
            return res.status(404).json({error: "Video not found"});
        }
        res.json({numOfView: video.numOfView});
    } catch (error) {
        res.status(500).json({ error: "Failed to get the number of view",error });
    }
}
const addLike = async (req, res) => {
    try {

        if(!req.params.videoId || !req.body.isLike){
            return res.status(400).json({error: "Missing parameters: You must provide a videoId and isLike in the body"});
        }
        const userId = req.auth.userId;
        const videoId = req.params.videoId;
        const isLike = req.body.isLike;
        const video = await Video.findById(videoId);
        
        if (!video) {
            return res.status(404).json({error: "Video not found"});
        }

        const newLike = new Like({
            userId: userId,
            videoId: videoId,
            isLike: isLike,
        });
        await newLike.save();
        if (isLike) {
            await Video.updateOne({_id: videoId},{$inc: {numOfLike: 1}});
        } else {
            await Video.updateOne({_id: videoId},{$inc: {numOfDislike: 1}});
        }
        res.json({message: "Like added successfully"});
    } catch (error) {
        res.status(500).json({ error: "Failed to add the like",error });
    }
}


export default {
    addVideo,
    getVideos,
    getVideo,
    getTag,
    getLikedVideo,
    getLike,
    getViews,
    addLike,
    deleteVideo,
    getallVideos
}