import History from '../models/history.js';
import Video from '../models/video.js';


const getHistory = async (req, res) => {
    try {
        console.log("inside his");
        const userId = req.auth.userId;
        //get only the 20 first history
        const history = await History.find({userId: userId}).limit(20);
        //sort the history with most recent watched video
        history.sort((a, b) => b.watchedAt - a.watchedAt);
        //get des video  name 
        console.log(history);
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