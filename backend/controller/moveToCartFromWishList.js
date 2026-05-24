// ✅ MOVE WISHLIST ITEM TO CART

const cartModel = require("../models/cartProduct")
const wishlistModel = require("../models/wishlistModel");

const moveToCart = async (req, res) => {
  try {
    const { productId, userId } = req.body;

    // Check if already in cart
    const cartItem = await cartModel.findOne({ productId, userId });

    if (cartItem) {
      cartItem.quantity += 1;
      await cartItem.save();
    } else {
      await cartModel.create({
        productId,
        userId,
        quantity: 1
      });
    }

    // Remove from wishlist
    await wishlistModel.deleteOne({ productId, userId });

    res.status(200).json({
      success: true,
      message: "Moved to cart"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error moving to cart",
      error: error.message
    });
  }
};

module.exports = moveToCart

