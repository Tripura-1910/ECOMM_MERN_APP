
const cartModel = require("../models/cartProduct")
const wishlistModel = require("../models/wishlistModel");

// ✅ REMOVE FROM WISHLIST
const removeFromWishlist = async (req, res) => {
  try {
    const { productId, userId } = req.body;

    await wishlistModel.deleteOne({ productId, userId });

    res.status(200).json({
      success: true,
      message: "Removed from wishlist"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error removing from wishlist",
      error: error.message
    });
  }
};

module.exports = removeFromWishlist