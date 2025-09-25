const mongoose=require("mongoose")
const likedSchema=new mongoose.Schema({
userid:{type:mongoose.Schema.Types.ObjectId,ref:"User"},
blogid:{type:mongoose.Schema.Types.ObjectId,ref:"Blog"}
 })
 module.exports=new mongoose.model("Likes",likedSchema)