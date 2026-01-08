import mongoose , { Schema } from "mongoose"



const courseSchema = new Schema({
    title: {
        type : String , 
        required : true , 
    } , 
    // notes : {
    //     type : String , 
    //     required : false 
    // }, 
    userId : {
     type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "User", 
    }
}, {timestamps : true} ) ; 


const CourseModel = mongoose.models.Course || mongoose.model("Course" , courseSchema) ; 
export default CourseModel ; 