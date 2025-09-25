const staffcontrol = require("./staffschema")
const multer = require("multer")

const storage = multer.diskStorage({
    destination: function (req, res, cb) {
        cb(null, './imageupload')
    },
    filename: function (req, file, cb) {
        cb(null, file.originalname);
    }
})

const staffimageupload = multer({ storage: storage }).single('image')

const staffregister = ((req, res) => {
    let user = new staffcontrol({
        username: req.body.username,
        email: req.body.email,
        staffid: req.body.staffid,
        subject: req.body.subject,
        phone: req.body.phone,
        password: req.body.password,
        confirmpassword: req.body.confirmpassword,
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

const staffview = ((req, res) => {
    staffcontrol.find({status:false})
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
const approvedstaffview = ((req, res) => {
    staffcontrol.find({status:true})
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


const approvestaff = ((req, res) => {
    staffcontrol.findOneAndUpdate(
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

const staffdelete = ((req, res) => {
    staffcontrol.findByIdAndDelete({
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

const stafflogin = (req, res) => {
    const staffid = req.body.staffid;
    const password = req.body.password
    staffcontrol.findOne({ staffid, password })
        .then((result) => {
            if (result) {
                if (result.status == false) {
                    return res.json({
                        status: 404,
                        msg: "Take approve from admin"
                    })
                }
                if (staffid == result.staffid && password == result.password) {
                    return res.json({
                        data: result,
                        message: "Login succesfully",
                        status: 200
                    })
                }
            } else {
                return res.json({
                    message: `${staffid} User is not valid Check your staffid`,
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

const stafffindbyid = ((req, res) => {
    staffcontrol.findById(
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

module.exports = { staffimageupload, staffregister, staffview, stafflogin, approvestaff, staffdelete,approvedstaffview ,stafffindbyid}