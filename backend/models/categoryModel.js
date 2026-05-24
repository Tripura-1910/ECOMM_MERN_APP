const mongoose = require("mongoose")

const categorySchema = new mongoose.Schema({

    // Main category name
    categoryName: String,
   
},{
    timestamps: true
});

const categoryModel = mongoose.model("categories", categorySchema)

module.exports = categoryModel