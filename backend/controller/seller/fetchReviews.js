const reviewModel = require("../../models/reviewModel")

const getSellerReviewsController = async (req, res) => {
  try {
    const sellerId = req.userId;

    if (!sellerId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized"
      });
    }

    // Fetch reviews for this seller
    const reviews = await reviewModel.find({
      sellerId
      // optionally add: status: "approved"
    })
      .populate("userId", "name email profilePic")
      .populate("productId", "productName productImage")
      .sort({ createdAt: -1 });

    return res.json({
      success: true,
      data: reviews
    });

  } catch (err) {
    console.log(err);
    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};

module.exports = getSellerReviewsController;