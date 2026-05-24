const orderModel = require("../../models/orderModel")

const getOrdersForAssignment = async (req, res) => {
  try {

    const orders = await orderModel
      .find({})
      .populate("userId", "name email")
      .populate("addressId")
      .populate("deliveryAgentId", "name email")   // 👈 important
      .select("_id userId addressId totalAmount orderStatus deliveryAgentId deliveryStatus")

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

module.exports = getOrdersForAssignment