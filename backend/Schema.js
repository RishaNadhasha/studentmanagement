const mongoose=require("mongoose")
const info=new mongoose.Schema({
 title:{type:String},
 description:{type:String},
 category:{type:String},
 author:{type:String},
 RegisterDate:{type:Date , default:Date.now()
    
 }
 })
 module.exports=new mongoose.model("Blog",info)