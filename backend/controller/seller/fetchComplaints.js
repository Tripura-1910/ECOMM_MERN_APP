const complaintModel = require("../../models/complaintModel");
const productModel = require("../../models/productModel");

const getSellerComplaintsController = async (req, res) => {
  try {
    const sellerId = req.userId;

    if (!sellerId) {
      return res.status(401).json({
        message: "Unauthorized",
        success: false,
        error: true
      });
    }

    // 1️⃣ Get all seller product IDs
    const sellerProducts = await productModel.find({ sellerId }).select("_id");
    const sellerProductIds = sellerProducts.map(p => p._id);

    if (!sellerProductIds.length) {
      return res.json({
        success: true,
        error: false,
        data: []
      });
    }

    // 2️⃣ Fetch complaints for those products
    const complaints = await complaintModel.find({
      productId: { $in: sellerProductIds }
    })
      .populate("userId", "name email")
      .populate("productId", "productName productImage")
      .populate("orderId")
      .sort({ createdAt: -1 });

    return res.json({
      message: "Seller complaints fetched successfully",
      success: true,
      error: false,
      data: complaints
    });

  } catch (err) {
    return res.status(500).json({
      message: err.message || "Server error",
      success: false,
      error: true
    });
  }
};

module.exports = getSellerComplaintsController;