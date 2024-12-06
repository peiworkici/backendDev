import History from '../models/history.js';
import Video from '../models/video.js';


// //get all history
// const getAll = async (req, res) => {
//     try {
//         const history = await History.find();
//         res.json({history});
//     } catch (error) {
//         res.status(500).json({ error: error, message: "Failed to get the history" });
//     }
// };


const getHistory = async (req, res) => {
    try {

        const userId = req.auth.userId;
        const history = await History.find({userId: userId}); 
        //sort the history with most recent watched video
        history.sort((a, b) => b.watchedAt - a.watchedAt);
        //get des video  name 
        const result = [];
        for (const item of history) {
            const video = await Video.findById(item.videoId);
            result.push({
                videoId: video._id,
                videoName: video?.name,
                watchedAt: item?.watchedAt
            });
        }
        res.json({history: result});
    } catch (error) {
        res.status(500).json({ error: error, message: "Failed to get the history" });
    }
};

export default { getHistory };