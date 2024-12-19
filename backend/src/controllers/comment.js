import Video from '../models/video.js';
import Comment from '../models/comment.js';

const createComment = async (req, res) => {
    try {
        if (!req.body.content || !req.params.videoId) {
            return res.status(400).json({error: "Missing parameters: You must provide a content of the comment and the videoId"});
        }
        const videoId = req.params.videoId;
        const userId = req.auth.userId;
        const video = await Video.findById(videoId);
        if (!video) {
            return res.status(404).json({error: 'Video not found'});
        }
        const newComment = new Comment({
            userId: userId,
            videoId: videoId,
            content: req.body.content,
            addedAt: new Date()
        });
        await newComment.save();
        res.status(201).json({ message: 'Comment successfully added to the video' });
    } catch (error) {
        res.status(500).json({ message: 'Failed to save the comment', error: error });
    }
};

const getComments = async (req, res) => {
    try {
        if (!req.params.videoId || req.params.videoId.trim() === '') {
            return res.status(400).json({error: 'Missing parameters: You must provide a videoId'});
        }
        const videoId = req.params.videoId;
        const video = await Video.findById(videoId);
        if (!video) {
           return res.status(404).json({error: 'Video not found'});
        }
        const comments = await Comment.find({videoId: videoId});
        res.json({comments: comments.map(comment => {
            return {
                id: comment._id,
                content: comment.content,
            };
        })});
    } catch (error) {
        res.status(500).json({ error: error, message: 'Failed to get the video comments'});
    }
};

const getComment = async (req, res) => {
    try {
        if(!req.params.commentId || req.params.commentId.trim() === '') {
            return res.status(400).json({error: 'Missing parameters: You must provide a commentId'});
        }
        const commentId = req.params.commentId;
        const comment = await Comment.findById(commentId);
        if (!comment) {
            return res.status(404).json({error: 'Comment not found'});
        }
        res.json({comment});
    } catch (error) {
        res.status(500).json({ message: 'Failed to get the comment', error: error });
    }
};

//delete a comment by only the user who created it 
const deleteComment = async (req, res) => {
    try {
        const userId = req.auth.userId;
        if (!req.params.commentId || req.params.commentId.trim() === '') {
            return res.status(400).json({error: 'Missing parameters: You must provide a commentId'});
        }
        const commentId = req.params.commentId;
        const comment = await Comment.findById(commentId);
        if (!comment) {
            return res.status(404).json({error: 'Comment not found'});
        } 
        //check if the user is the creator of the comment comparing the userId in the token and the userId in the comment
        if (userId !== comment.userId.toString()) {
            return res.status(403).json({error: 'You are not allowed to delete this comment'});
        }
        await Comment.deleteOne({_id: commentId});
        res.json({message: 'Comment successfully deleted'});
    } catch (error) {
        res.status(500).json({ message: 'Failed to delete the comment', error: error });
    }
};

export default { createComment, getComments, deleteComment, getComment };