const reviewModel = require("../../models/reviewModel");


// GET ALL REVIEWS (ADMIN)
const getAllReviews = async (req, res) => {
  try {

    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;

    const skip = (page - 1) * limit;

    const reviews = await reviewModel.find()
      .populate("userId", "name email")       // adjust fields as per user schema
      .populate("productId", "productName productImage")
      .populate("orderId")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const totalReviews = await reviewModel.countDocuments();

    res.status(200).json({
      success: true,
      totalReviews,
      currentPage: page,
      totalPages: Math.ceil(totalReviews / limit),
      data: reviews
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = { getAllReviews };