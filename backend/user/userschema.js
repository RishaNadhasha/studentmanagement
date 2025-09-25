const mongoose=require("mongoose")
const info=new mongoose.Schema({
 image:{type:Object},
 name:{type:String},
 email:{type:String},
 phone:{type:Number},
 studid:{type:Number},
 class:{type:Number},
 password:{type:String},
 confirmpassword:{type:String},
 status:{type:Boolean,default:false},
 RegisterDate:{type:Date , default:Date.now()}
 })
 module.exports=new mongoose.model("User",info)