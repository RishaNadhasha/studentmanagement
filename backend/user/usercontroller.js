const control = require("./userschema")
const multer = require("multer")

const storage = multer.diskStorage({
    destination: function (req, res, cb) {
        cb(null, './imageupload')
    },
    filename: function (req, file, cb) {
        cb(null, file.originalname);
    }
})

const imageupload = multer({ storage: storage }).single('image')

const register = ((req, res) => {
    let user = new control({
        name: req.body.name,
        email: req.body.email,
        studid:req.body.studid,
        class:req.body.class,
        phone: req.body.phone,
        password:req.body.password,
        confirmpassword:req.body.confirmpassword,
        image: req.file
    })
    user.save()
        .then((result) => {
            res.json({
                message: "details saved",
                data: result
            })
        })
        .catch((err) => {
            console.log(err);

        })
})

const view = ((req, res) => {
    control.find()
        .then((result) => {
            res.json({
                message: "details saved",
                data: result
            })
        })
        .catch((err) => {
            console.log(err);

        })
})




const userupdate = ((req, res) => {
    control.findByIdAndUpdate({
        _id: req.params.id
    },
        {
            name: req.body.name,
            email: req.body.email,
            phone: req.body.phone,
            image: req.file
        }, { new: true })
        .then((result) => {
            res.json({
                message: "details saved",
                data: result
            })
        })
        .catch((err) => {
            console.log(err);

        })
})

const userdelete = ((req, res) => {
    control.findByIdAndDelete({
        _id: req.params.id
    })
        .then((result) => {
            res.json({
                message: "details saved",
                data: result
            })
        })
        .catch((err) => {
            console.log(err);

        })
})

const Login = ((req, res) => {
    const{studid,password}=req.body;
    control.findOne({studid,password})
        .then((result) => {
            res.json({
                message: "details saved",
                data: result
            })
        })
        .catch((err) => {
            console.log(err);

        })
})

const userLogin = (req, res) => {
    const email = req.body.email;
    const name = req.body.name
    control.findOne({ email, name })
        .then((result) => {
            if (result) {
                if (result.status == false) {
                    return res.json({
                        status: 404,
                        msg: "Take approve from admin"
                    }) 
                }
                if (email == result.email && name == result.name) {
                   return  res.json({
                        data: result.email,
                        username:result.name,
                        message: "Login succesfully",
                        status: 200
                    })
                }
            } else {
              return  res.json({
                    message: `${email} User is not valid Check your email`,
                });
            }
        })
        .catch((err) => {
            console.error(err);
           return res.json({
                status: 500
            })
        });
};


const ApproveUser = ((req, res) => {
    control.findOneAndUpdate(
        { _id: req.params.id },
        { status: true }, { new: true }

    )
        .then((result) => {
            res.json({
                message: "Approve successfully",
                data: result
            })
        })
        .catch((err) => {
            console.log(err);
        })
})

const findbyid = ((req, res) => {
    control.findById(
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

module.exports = { imageupload, register, view, userupdate, userdelete, findbyid, ApproveUser ,userLogin,Login}