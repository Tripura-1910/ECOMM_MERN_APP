const orderModel = require("../../models/orderModel");

const updatePaymentStatusController = async (req, res) => {
  try {
    const { orderId, paymentStatus } = req.body;

    if (!orderId || !paymentStatus) {
      return res.json({
        success: false,
        message: "Order ID and payment status required",
      });
    }

    // validate status
    if (!["pending", "paid"].includes(paymentStatus)) {
      return res.json({
        success: false,
        message: "Invalid payment status",
      });
    }

    const order = await orderModel.findByIdAndUpdate(
      orderId,
      { paymentStatus: paymentStatus },
      { new: true }
    );

    if (!order) {
      return res.json({
        success: false,
        message: "Order not found",
      });
    }

    return res.json({
      success: true,
      message: "Payment status updated successfully",
      data: order,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || error,
    });
  }
};

module.exports = updatePaymentStatusController