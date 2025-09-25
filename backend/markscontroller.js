const marks=require("./markschema")

const marksregister=((req,res)=>{
    let studmarks= new marks({
      studentid:req.params.id,
      tamil:req.body.tamil,
      english:req.body.english,
      maths:req.body.maths,
      science:req.body.science,
      social:req.body.social,
      total:req.body.total
    })
    studmarks.save()
    .then((result)=>{
        res.json({
            message:"details saved",
            data:result
        })
    })
    .catch((error)=>{
        console.log(error);
        
    })
})

const marksview=((req,res)=>{
    marks.find()
        .then((result)=>{
        res.json({
            message:"details saved",
            data:result
        })
    })
    .catch((error)=>{
        console.log(error);
        
    })
})

const marksfindone = (req, res) => {
    const studentid = req.params.id;
    marks.findOne({ studentid })
                .populate("studentid")

        .then((result) => {
            return res.json({    
                  message:"details shown",
                  data:result})
        })
        .catch((err) => {
            console.log(err);
        });
};

module.exports={marksview,marksregister,marksfindone}