import History from '../models/history.js';
import Video from '../models/video.js';


//get all history
const getAll = async (req, res) => {
    try {
        const history = await History.find();
        res.json({history});
    } catch (error) {
        res.status(500).json({ error: "Failed to get the history",error });
    }
}
const getHistory = async (req, res) => {
    try {

        const userId = req.auth.userId;

        const history = await History.find({userId: userId}); 
        //sort the history with most recent watched video
        history.sort((a, b) => b.watchedAt - a.watchedAt);
        //get des video  name 
        const result = [];
        for(let i = 0; i < history.length; i++){
            const video = await Video.findById(history[i].videoId);
            result.push({
                videoId: video._id,
                videoName: video.name,
                watchedAt: history[i].watchedAt
            });
        }
        res.json({history: result});
    } catch (error) {
        res.status(500).json({ error: "Failed to get the history",error });
    }
}

export default { getHistory, getAll };