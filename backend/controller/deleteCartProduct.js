const cartModel = require("../models/cartProduct")


const deleteCartProduct = async(req,res)=>{
    try {

    const currentUserId = req.userId
    const addToCartProductId = req.body._id

     const deleteProduct = await cartModel.deleteOne(
        {
        _id : addToCartProductId, 
        userId: currentUserId  
        }
    )

    res.json({ 
        message : "Product deleted from cart.",
        success : true,
        error : false,
        data : deleteProduct
    })



    } catch (error){
        res.json({
        message : error.message || error,
        success : false,
        error : true
    })
    }
}

module.exports = deleteCartProduct