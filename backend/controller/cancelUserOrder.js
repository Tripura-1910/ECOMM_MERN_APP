const orderModel = require("../models/orderModel");
const productModel = require("../models/productModel");

const cancelOrderController = async (req, res) => {
  try {
    const userId = req.userId;
    const { orderId } = req.body;

    const order = await orderModel.findOne({
      _id: orderId,
      userId,
    });

    if (!order) {
      return res.json({
        success: false,
        message: "Order not found",
      });
    }

    // ❌ prevent cancelling shipped/delivered
    if (
      order.orderStatus === "shipped" ||
      order.orderStatus === "delivered"
    ) {
      return res.json({
        success: false,
        message: "Order cannot be cancelled now",
      });
    }

    // ❌ prevent double cancel
    if (order.orderStatus === "cancelled") {
      return res.json({
        success: false,
        message: "Order already cancelled",
      });
    }

    /* --------------------------------
       🔥 RESTORE PRODUCT STOCK
    -------------------------------- */
    for (const item of order.products) {
      if (!item.productId || !item.quantity) continue;

      await productModel.findByIdAndUpdate(
        item.productId,
        {
          $inc: { quantity: item.quantity }, // ✅ add back stock
        }
      );
    }

    /* --------------------------------
       UPDATE ORDER STATUS
    -------------------------------- */
    order.orderStatus = "cancelled";
    await order.save();

    res.json({
      success: true,
      message: "Order cancelled and stock restored",
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = cancelOrderController;