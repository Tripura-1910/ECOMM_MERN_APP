const mongoose = require("mongoose")

const reviewSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    },

    productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "product",
        required: true
    },

    orderId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "order",
        required: true
    },
    
     sellerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user"
    },

    rating: {
        type: Number,
        required: true,
        min: 1,
        max: 5
    },

    comment: {
        type: String,
        default: ""
    },
     status: {
        type: String,
        enum: ["approved", "open", "flagged", "resolved", "rejected"],
        default: "approved"
    }

},{
    timestamps: true
})

const reviewModel = mongoose.model("review", reviewSchema)

module.exports = reviewModel