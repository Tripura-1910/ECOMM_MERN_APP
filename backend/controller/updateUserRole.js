const userModel = require("../models/userModel")


async function updateUserRole(req, res) {
    try {

        const sessionUser = req.userId

        const {userId, email, name, role} = req.body

        const payload = {
            ...(email && {email : email}),
            ...(name && {name : name}),
            ...(role && {role : role}),
        }


        const user = await userModel.findById(sessionUser)


        console.log("user.role",user.role)

        const updateUserRole = await userModel.findByIdAndUpdate(userId,payload)

        res.json({
            data : updateUserRole,
            message : "User role updated.",
            success : true,
            error : false,
        })


    } catch (err) {
       res.status(400).json({
        message : err.message || err,
        error: true,
        success: false
       })
    }
}

module.exports = updateUserRole