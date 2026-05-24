const cartModel = require("../models/cartProduct")

const updateCartQuantity = async (req, res) => {
  try {

    const currentUserId = req.userId
    const addToCartProductId = req.body._id
    const qty = req.body.quantity

    const updateProduct = await cartModel.updateOne(
      {
        _id: addToCartProductId,
        userId: currentUserId     // ✅ security check
      },
      {
        ...(qty && { quantity: qty })
      }
    )

    res.json({
      message: "Product Quantity Updated..",
      data: updateProduct,
      success: true,
      error: false
    })

  } catch (error) {
    res.json({
      message: error.message || error,
      success: false,
      error: true
    })
  }
}

module.exports = updateCartQuantity