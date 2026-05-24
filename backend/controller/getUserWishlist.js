const wishlistModel = require("../models/wishlistModel");

// ✅ GET USER WISHLIST
const getWishlist = async (req, res) => {
  try {
    const userId = req.userId;   // ✅ FIXED

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "User not authenticated"
      });
    }

    const wishlist = await wishlistModel
      .find({ userId })
      .populate("productId")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: wishlist.length,
      data: wishlist
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Error fetching wishlist",
      error: error.message
    });
  }
};

module.exports = getWishlist