const orderModel = require("../../models/orderModel");

const adminUpdateOrderStatusController = async (req, res) => {
  try {
    const { orderId, orderStatus } = req.body;

    // ===== VALIDATION =====
    if (!orderId || !orderStatus) {
      return res.status(400).json({
        message: "Order ID and status are required",
        success: false,
        error: true,
      });
    }

    // Allowed status flow
    const validStatus = [
      "placed",
      "processing",
      "shipped",
      "delivered",
      "cancelled",
      "finished"
    ];

    if (!validStatus.includes(orderStatus)) {
      return res.status(400).json({
        message: "Invalid order status",
        success: false,
        error: true,
      });
    }

    // ===== UPDATE ORDER =====
    const updatedOrder = await orderModel.findByIdAndUpdate(
      orderId,
      {
        orderStatus: orderStatus,
      },
      {
        new: true, // return updated document
      }
    );

    if (!updatedOrder) {
      return res.status(404).json({
        message: "Order not found",
        success: false,
        error: true,
      });
    }

    return res.json({
      message: "Order status updated successfully",
      data: updatedOrder,
      success: true,
      error: false,
    });

  } catch (error) {
    console.log("Update Order Status Error:", error);

    res.status(500).json({
      message: error.message || "Server error",
      success: false,
      error: true,
    });
  }
};

module.exports = adminUpdateOrderStatusController;