const mongoose=require("mongoose")
const staff=new mongoose.Schema({
 image:{type:Object},
 username:{type:String},
 staffid:{type:Number},
 email:{type:String},
 subject:{type:String},
 phone:{type:Number},
 password:{type:String},
 confirmpassword:{type:String},
 status:{type:Boolean,default:false},
 RegisterDate:{type:Date , default:Date.now()}
 })
 module.exports=new mongoose.model("Staff",staff)