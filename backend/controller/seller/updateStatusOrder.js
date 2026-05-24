const orderModel = require("../../models/orderModel");
const productModel = require("../../models/productModel");

const sellerUpdateOrderStatusController = async (req, res) => {
  try {
    const sellerId = req.userId;
    const { orderId } = req.params;
    const { orderStatus } = req.body;

    // 1️⃣ Validate seller
    if (!sellerId) {
      return res.status(401).json({
        message: "Unauthorized",
        success: false,
        error: true
      });
    }

    // 2️⃣ Validate status
    const allowedStatuses = ["placed","placed", "processing", "shipped", "delivered", "cancelled"];

    if (!allowedStatuses.includes(orderStatus)) {
      return res.status(400).json({
        message: "Invalid order status",
        success: false,
        error: true
      });
    }

    // 3️⃣ Find order
    const order = await orderModel.findById(orderId).populate(
      "products.productId"
    );

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
        success: false,
        error: true
      });
    }

    // 4️⃣ Check if this seller owns at least one product in this order
    const sellerProductExists = order.products.some(
      item =>
        item.productId.sellerId.toString() ===
        sellerId.toString()
    );

    if (!sellerProductExists) {
      return res.status(403).json({
        message: "You are not authorized to update this order",
        success: false,
        error: true
      });
    }

    // 5️⃣ Optional: Prevent invalid status transitions
    if (order.orderStatus === "Delivered") {
      return res.status(400).json({
        message: "Delivered orders cannot be modified",
        success: false,
        error: true
      });
    }

    // 6️⃣ Update status
    order.orderStatus = orderStatus;
    await order.save();

    return res.json({
      message: "Order status updated successfully",
      success: true,
      error: false,
      data: order
    });

  } catch (err) {
    return res.status(500).json({
      message: err.message || "Server error",
      success: false,
      error: true
    });
  }
};

module.exports = sellerUpdateOrderStatusController