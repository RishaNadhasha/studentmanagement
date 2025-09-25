const Likes=require("./likedschema")

const likesregister=((req,res)=>{
    let likeduser=new Likes({
      userid:req.body.userid,
      blogid:req.body.blogid
    })
    likeduser.save()
    .then((result)=>{
        res.json({
            message:"details saved",
            data:result
        })
    })
    .catch((err)=>{
        console.log(err);
        
    })
    })

    const viewlikes=((req,res)=>{
        Likes.find()
        .populate("userid")
         .populate("blogid")
            .then((result)=>{
        res.json({
            message:"details saved",
            data:result
        })
    })
    .catch((err)=>{
        console.log(err);
        
    })
    })

    const likeupdates=((req,res)=>{
        Likes.findByIdAndUpdate({
            _id:req.body.id},
        {
          userid:req.body.userid,
          blogid:req.body.blogid
        },{new:true})   
    .then((result)=>{
        res.json({
            message:"details saved",
            data:result
        })
    })
    .catch((err)=>{
        console.log(err);
        
    })
    })
    
    const likesdelete=((req,res)=>{
        Likes.findByIdAndDelete({
            _id:req.body.id
        })
          .then((result)=>{
        res.json({
            message:"details deleted",
            data:result
        })
    })
    .catch((err)=>{
        console.log(err);
        
    })
    })
    
module.exports={likesregister,viewlikes,likeupdates,likesdelete}