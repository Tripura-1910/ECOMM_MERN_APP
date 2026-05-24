const userModel = require("../models/userModel")

async function allUsersController(req, res) {

    try {

      

      const allUsers = await userModel.find()

      res.json({
        message : "All users fetched successfully",
        success : true,
        error : false,
        data : allUsers
      })


    } catch (err) {
      res.status(400).json({
        message : err.message || err,
        success : false,
        error : true
      })
    }
}

module.exports = allUsersController