const blog=require("./Schema")

const register=((req,res)=>{
    let detail=new blog({
         title:req.body.title,
         description:req.body.description,
         category:req.body.category,
         author:req.body.author
    })
    detail.save()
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

const blogfindbyid = ((req, res) => {
    blog.findById(
        { _id: req.params.id }
    )
        .then((result) => {
            res.json({
                message: "Find By ID Successfully",
                data: result
            })
        })
        .catch((err) => {
            console.log(err);

        })
})

    const view=((req,res)=>{
        blog.find()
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

    const update=((req,res)=>{
        blog.findByIdAndUpdate({
            _id:req.params.id},
        {
            title:req.body.title,
            description:req.body.description,
            category:req.body.category,
            author:req.body.author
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
    
    const blogdelete=((req,res)=>{
        blog.findByIdAndDelete({
            _id:req.params.id
        })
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
    
module.exports={register,view,update,blogdelete,blogfindbyid}