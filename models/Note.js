const mongoose = require("mongoose")
const NoteSchema = mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:'User'

    },
    title:{
        type:String,
        required:[true,"enter the title here"]
    },
    content:{
        type:String,
        required:true
    },
    createdAt:{
        type:String,
        required:false
    }
},{
    timestamps:true
})

module.exports = mongoose.model("Note",NoteSchema)