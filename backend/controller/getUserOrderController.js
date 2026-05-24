const orderModel = require("../models/orderModel");


const getUserOrdersController = async (req, res) => {
  try {
    const userId = req.userId;

    const orders = await orderModel
      .find({ userId })
      .populate("addressId")
      .sort({ createdAt: -1 }); // latest first

    res.json({
      success: true,
      data: orders,
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = getUserOrdersController;