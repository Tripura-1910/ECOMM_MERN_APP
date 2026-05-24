const orderModel = require("../models/orderModel")

const getUserOrderCountController = async (req, res) => {
  try {
    const userId = req.userId;

    // count only this user's orders
    const totalOrders = await orderModel.countDocuments({
      userId,
      orderStatus: { $ne: "cancelled" } // optional (exclude cancelled)
    });

    res.json({
      success: true,
      data: {
        totalOrders
      }
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = getUserOrderCountController;