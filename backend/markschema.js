const mongoose=require("mongoose")
const marksschema=new mongoose.Schema({
    studentid:{type:mongoose.Schema.Types.ObjectId,ref:"User"},
    tamil:{type:Number},
    english:{type:Number},
    maths:{type:Number},
    science:{type:Number},
    social:{type:Number},
    total:{type:Number}
})
module.exports=new mongoose.model("Marks",marksschema)