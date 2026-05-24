const orderModel = require("../../models/orderModel")

const getDeliveryHistory = async (req, res) => {

  try {

    const deliveryAgentId = req.userId   // from auth middleware

    const orders = await orderModel.find({
      deliveryAgentId: deliveryAgentId,
      deliveryStatus: {
        $in: ["delivered", "pickup_failed", "delivery_failed", "returned"]
      }
    })
    .populate("userId", "name email")
    .populate("addressId")
    .select("_id userId addressId products totalAmount paymentMethod paymentStatus deliveryStatus createdAt")
    .sort({ createdAt: -1 })

    res.json({
      success: true,
      data: orders
    })

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    })

  }

}

module.exports = getDeliveryHistory