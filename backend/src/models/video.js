// import mongoose from "mongoose";
// import tag from "./tag.js";

// const videoSchema = mongoose.Schema({
//     title: { type: String, required: true },
//     description: { type: String, required: true },
//     url: { type: String, required: true },
//     likeNumber: { type: Number, required: false },
//     dislikeNumber: { type: Number, required: false },
//     numberOfViews: { type: Number, required: false },
//     tags: [{ type: String, required: false }],
//     //tags : [{ type: mongoose.Schema.Types, ref: 'Tag' }]
// });

import mongoose from "mongoose";
import uniqueValidator from "mongoose-unique-validator";

const videoSchema = mongoose.Schema({
    name        : {type:String,required:true},
    description : {type:String,required:true},
    like        : { type: Number },
    dislike     : { type: Number },
    viewed      : { type: Number },
    url         : { type: String, required: true, unique: true },
});

videoSchema.plugin(uniqueValidator);


export default mongoose.model('Video', videoSchema);