import Video from '../models/Video.js'

const  getVideos = async (req, res, next) => {
    Video.find()
        .then( (videos) => res.status(200).json( videos ))
        .catch(err => res.status(400).json({err}))   
}
const addVideo = (req, res, next) =>{
    if (!req.body.name || !req.body.description || !req.body.url ) {
        return res.status(400).json({ error: 'Missing parameters' });
      }
    const video = new Video({
        name : req.body.name,
        description : req.body.description,
        like : req.body.like,
        dislike: req.body.dislike,
        viewed: req.body.viewed,
        url: req.body.url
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

const getTag = (req, res, next) => {}
const getLikedVideo = (req, res, next) => {}
const getLike = (req, res, next) => {}
const getViews = (req, res, next) => {}
const addLike = (req, res, next) => {}


export default {
    addVideo,
    getVideos,
    getVideo,
    getTag,
    getLikedVideo,
    getLike,
    getViews,
    addLike
}