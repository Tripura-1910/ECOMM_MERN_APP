const userModel = require('../models/userModel')
const jwt = require('jsonwebtoken')

async function deleteUserController(req, res) {
    try {

        const token = req.cookies.token

        if (!token) {
            throw new Error("Unauthorized. Please login again.")
        }

        const decode = jwt.verify(token, process.env.TOKEN_SECRET_KEY)

        if (!decode?._id) {
            throw new Error("Invalid token.")
        }

        const deleteUser = await userModel.findByIdAndDelete(decode._id)

        if (!deleteUser) {
            throw new Error("User not found.")
        }

        // Clear cookie after delete
        res.clearCookie("token")

        res.status(200).json({
            message: "Account deleted successfully.",
            success: true,
            error: false
        })

    } catch (err) {
        res.status(400).json({
            message: err.message || "Something went wrong",
            success: false,
            error: true
        })
    }
}

module.exports = deleteUserController
