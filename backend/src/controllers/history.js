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

        const history = await History.find({userId: userId}).lean(); //lean() to get a plain javascript object instead of a mongoose
        //sort the history with most recent watched video
        history.sort((a, b) => b.watchedAt - a.watchedAt);
        //get des video  name 
        for(let i=0; i<history.length; i++){
            const video = await Video.findById(history[i].videoId);
            //console.log("*****hello",video);
            history[i].videoName = video? video.name : null;
            //history[i].videoName = video.name;
        }
        res.json({history});
    } catch (error) {
        res.status(500).json({ error: "Failed to get the history",error });
    }
}

export default { getHistory, getAll };