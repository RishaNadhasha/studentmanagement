const express=require("express")
const path=require("path")
const app=express()
const port=3002

const bodyparser=require("body-parser")
app.use(bodyparser.json())

const cors = require("cors")
app.use(cors())

var db=require("./DataBase")
var router=require("./blogrouter")
app.use("/", router)

app.use('/imgupload', express.static(path.join(__dirname,'imageupload')));
app.use('/staffimgupload', express.static(path.join(__dirname,'staffimageupload')));

app.listen(port,()=>{
    console.log(`server running successfully in port${port}`)
})