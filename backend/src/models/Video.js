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