const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    name: String,
    email: {
        type: String,
        unique: true,
        required: true,
    },
    password: String,
    profilePic: String,
    role: {
        type: String,
        enum: ["USER", "ADMIN", "DELIVERY","SELLER"],
        default: "USER"
    },
    isSellerApproved: {
           type: Boolean,
           default: false
    },
    resetPasswordToken: {
        type: String
    },
    resetPasswordExpire: {
        type: Date
    }
},{
    timestamps: true,
})


const userModel = mongoose.model("user", userSchema)

module.exports = userModel