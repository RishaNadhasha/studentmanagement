const mongoose=require("mongoose")
mongoose.connect("mongodb://127.0.0.1/Blog")
var database=mongoose.connection
database.on("error",console.error.bind("error"))
database.once("open",()=>{
    console.log("database connected with the server");
})
module.exports=database