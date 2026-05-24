const mongoose = require('mongoose')

const addToCart = mongoose.Schema({
    productId : {
        ref : 'product',
        type : mongoose.Schema.Types.ObjectId,
        required : true
    },
    quantity : Number,
    userId : String,
},{
    timestamps : true
})

const cartModel = mongoose.model("addToCart",addToCart)

module.exports = cartModel