const reviewModel = require("../models/reviewModel");

const getUserReviewsController = async (req, res) => {
  try {

    const userId = req.userId; // from auth middleware

    // Fetch only user's reviews
    const reviews = await reviewModel
      .find({ userId })
      .populate("productId", "productName productImage sellingPrice")
      .populate("orderId", "_id")
      .sort({ createdAt: -1 });

    return res.json({
      success: true,
      error: false,
      data: reviews,
      message: "User reviews fetched successfully"
    });

  } catch (err) {
    console.log(err);

    return res.status(500).json({
      success: false,
      error: true,
      message: "Server error"
    });
  }
};

module.exports = getUserReviewsController