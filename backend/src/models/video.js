import mongoose from "mongoose";
import uniqueValidator from "mongoose-unique-validator";

const videoSchema = mongoose.Schema({
    name        : {type:String,required:true},
    description : {type:String,required:true},
    numOfLike  : { type: Number },
    numOfDislike : { type: Number },
    numOfView     : { type: Number },
    url         : { type: String, required: true, unique: true },
    tags       : [{type: mongoose.Schema.Types.ObjectId, ref: 'Tag'}],
    addedAt     : { type: Date, required: true },

});

videoSchema.plugin(uniqueValidator);

export default mongoose.model('Video', videoSchema);