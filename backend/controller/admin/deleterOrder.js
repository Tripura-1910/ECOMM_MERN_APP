const orderModel = require("../../models/orderModel");

const adminDeleteOrderController = async (req, res) => {

  try {

    const { orderId } = req.params;

    if (!orderId) {
      return res.json({
        success: false,
        message: "Order ID is required"
      });
    }

    const order = await orderModel.findById(orderId);

    if (!order) {
      return res.json({
        success: false,
        message: "Order not found"
      });
    }

    await orderModel.findByIdAndDelete(orderId);

    return res.json({
      success: true,
      message: "Order deleted successfully"
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server error while deleting order"
    });

  }

};

module.exports = adminDeleteOrderController