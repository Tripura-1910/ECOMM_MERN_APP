const wishlistModel = require("../models/wishlistModel");

const addToWishlist = async (req, res) => {
  try {
    const { productId } = req.body;

    const userId = req.userId;   // ✅ FIXED

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "User not authenticated"
      });
    }

    // Check if already exists
    const exists = await wishlistModel.findOne({ productId, userId });

    if (exists) {
      return res.status(200).json({
        success: true,
        message: "Already in wishlist"
      });
    }

    const newItem = new wishlistModel({ productId, userId });
    await newItem.save();

    res.status(201).json({
      success: true,
      message: "Added to wishlist",
      data: newItem
    });

  } catch (error) {
    console.log(error); // ✅ helpful debug
    res.status(500).json({
      success: false,
      message: "Error adding to wishlist",
      error: error.message
    });
  }
};

module.exports = addToWishlist