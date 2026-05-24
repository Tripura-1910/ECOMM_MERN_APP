const reviewModel = require("../models/reviewModel")

const getProductReviewsController = async (req, res) => {
  try {
    const { productId } = req.params;

    const reviews = await reviewModel
      .find({ productId })
      .populate("userId", "name") // show reviewer name
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: reviews,
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

module.exports = getProductReviewsController;