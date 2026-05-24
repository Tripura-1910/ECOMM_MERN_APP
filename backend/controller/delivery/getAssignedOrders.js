const orderModel = require("../../models/orderModel")

const getAssignedOrders = async (req, res) => {

  try {

    const userId = req.userId   // delivery agent id from auth middleware

    const orders = await orderModel.find({
      deliveryAgentId: userId
    })
    .populate("userId", "name email ")
    .populate("addressId")
    .select("_id userId addressId totalAmount orderStatus deliveryStatus products createdAt paymentMethod paymentStatus")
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

module.exports = getAssignedOrders