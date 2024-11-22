import mongoose from 'mongoose';
import uniqueValidator from "mongoose-unique-validator";


const tagSchema = mongoose.Schema({
    name: { type: String, required: true , unique: true},
});

tagSchema.plugin(uniqueValidator);

export default mongoose.model('Tag', tagSchema);