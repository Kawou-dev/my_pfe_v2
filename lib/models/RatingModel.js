import mongoose, { Schema } from "mongoose";


const ratingSchema = new Schema({
    rating : {
        type: Number , 
        required : true
    }, 
    userId : {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "User", 
    }
}, {timestamps: true}) ; 

const RatingModel = mongoose.models.Rating || mongoose.model("Rating" , ratingSchema) ; 
export default  RatingModel ; 