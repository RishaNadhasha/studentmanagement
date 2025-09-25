const express=require("express")
const router=express.Router()
const blogcontroller=require("./blogcontroller")
const usercontrol=require("./user/usercontroller")
const likescontrol=require("./likedcontroller")
const staffcontroller=require("./staffcontroller")
const markscontroller=require("./markscontroller")


router.post("/marksreg/:id",markscontroller.marksregister)
router.get("/marksview",markscontroller.marksview)
router.get("/marksfindone/:id",markscontroller.marksfindone)

router.post("/staffreg",staffcontroller.staffimageupload,staffcontroller.staffregister)
router.post("/stafflog",staffcontroller.stafflogin)
router.post("/staffview",staffcontroller.staffview)
router.post("/approvestaff/:id",staffcontroller.approvestaff)
router.post("/staffdelete/:id",staffcontroller.staffdelete)
router.post("/approved",staffcontroller.approvedstaffview)
router.get("/stafffindbyid/:id",staffcontroller.stafffindbyid)

router.post("/reg",blogcontroller.register)
router.get("/view",blogcontroller.view)
router.post("/update/:id",blogcontroller.update)
router.post("/delete/:id",blogcontroller.blogdelete)
router.post("/blogfindbyid/:id",blogcontroller.blogfindbyid)

router.post("/register",usercontrol.imageupload,usercontrol.register)
router.get("/viewuser",usercontrol.view)
router.post("/userupdate/:id",usercontrol.userupdate)
router.post("/userdelete/:id",usercontrol.userdelete)
router.post('/findbyid/:id',usercontrol.findbyid)
router.post("/approve/:id",usercontrol.ApproveUser)
router.post("/login",usercontrol.userLogin)
router.post ("/studlogin",usercontrol.Login)


router.post("/likesregister",likescontrol.likesregister)
router.get("/viewlikes",likescontrol.viewlikes)
router.put("/likesupdates ",likescontrol.likeupdates)
router.delete("/likesdelete",likescontrol.likesdelete)



module.exports=router