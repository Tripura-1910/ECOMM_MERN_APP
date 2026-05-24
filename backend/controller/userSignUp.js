const userModel = require('../models/userModel')
const bcrypt = require('bcryptjs')

async function userSignUpController(req, res) {
    try {
  
        const { name, email, password, profilePic } = req.body

        // 🔴 Check payload size (base64 image protection)
        if (profilePic) {
            const sizeInBytes = Buffer.byteLength(profilePic, 'base64')
            const sizeInMB = sizeInBytes / (1024 * 1024)

            if (sizeInMB > 10) {   // 2MB limit (you can adjust)
                throw new Error("Profile image is too large. Please upload an image smaller than 2MB.")
            }
        }

        if(!email) {
            throw new Error("Please provide email")
        }

        if(!password) {
            throw new Error("Please provide password")
        }

        if(!name) {
            throw new Error("Please provide name")
        }

        const user = await userModel.findOne({email})

        if(user) {
            throw new Error("User already exists with this email")
        }

        const salt = bcrypt.genSaltSync(10);
        const hashPassword = await bcrypt.hashSync(password, salt);

        if(!hashPassword) {
            throw new Error("Something went wrong while hashing password.")
        }

        const payload = {
            ...req.body,
            role: "USER",
            password: hashPassword,
        }

        const userData = new userModel(payload)
        const saveUser = await userData.save()

        res.status(201).json({
            data: saveUser,
            success: true,
            error: false,
            message: "User created successfully.",
        })

    } catch (err) {

        // 🔴 Handle payload too large error specifically
        if (err.type === 'entity.too.large') {
            return res.status(413).json({
                message: "Image upload failed. File size is too large. Please upload a smaller image.",
                error: true,
                success: false,
            })
        }

        res.status(400).json({
            message: err.message || "Something went wrong",
            error: true,
            success: false,
        })
    }
}

module.exports = userSignUpController
