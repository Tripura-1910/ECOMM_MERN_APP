const mongoose = require('mongoose')

const wishlistSchema = mongoose.Schema({
    productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'product',
        required: true
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        required: true
    }
}, {
    timestamps: true
})

const wishlistModel = mongoose.model("wishlist", wishlistSchema)

module.exports = wishlistModel