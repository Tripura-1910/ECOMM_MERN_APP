const userModel = require("../models/userModel")



async function userDetailsController(req,res) {
    try {
       
      
      const user = await userModel.findById(req.userId)

       

        res.status(200).json({
            message : "User details fetched successfully",
            data : user,
            success : true,
            error : false
       })

         


    } catch (err) {
        res.status(400).json({
            message : err.message || "Error fetching user details",
            success : false,
            error : true
        })
    }
}

module.exports = userDetailsController