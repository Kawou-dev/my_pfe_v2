import mongoose, { Schema } from "mongoose";

const CalendarSchema = new Schema({
    eventName : {
        type : String , 
        required : true , 
    }, 
    eventDate : {
        type : Date , 
        required : true 
    },
    userId : {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "User", 
    }
}, {timestamps : true} ) ; 

const CalendarModel = mongoose.models.Calendar || mongoose.model("Calendar" , CalendarSchema) ; 

export default CalendarModel  ; 