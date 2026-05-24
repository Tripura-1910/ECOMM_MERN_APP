const productModel = require("../../models/productModel")

const getCategoryProduct = async(req,res) => {
    try {

     const productCategory = await productModel.distinct("categoryName")

     console.log("categoryName",productCategory)

     const productByCategory = []

     for(const categoryName of productCategory){
        const product = await productModel.findOne({categoryName})

        if(product){
            productByCategory.push(product)
        }
     }

     res.status(200).json({
        message : "category product",
        data : productByCategory,
        success : true,
        error : false
     })


    } catch (err) {
        res.status(400).json({
            message : "Error fetching category!",
            success : false,
            error : true
        })
    }
}

module.exports = getCategoryProduct