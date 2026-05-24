const ComplaintModel = require("../../models/complaintModel");


const getAllComplaintsController = async (req, res) => {
  try {

    const complaints = await ComplaintModel.find()
      .populate("userId", "name email")
      .populate("productId", "productName productImage")
      .populate("orderId", "_id")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: complaints,
      message: "All complaints fetched"
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};

module.exports = getAllComplaintsController;