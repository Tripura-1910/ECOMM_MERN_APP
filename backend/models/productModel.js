const mongoose = require('mongoose')

const productSchema = mongoose.Schema({
    productName: String,
    brandName: String,
    categoryName: String,
    productImage: [],
    description: String,
    price: Number,
    quantity: Number,
    sellingPrice: Number,
    averageRating : {
        type : Number,
        default : 0
    },
    totalReviews : {
        type : Number,
        default : 0
    },
    sellerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
    required: true
  },
},{
    timestamps : true
})

const productModel = mongoose.model("product",productSchema)

module.exports = productModel