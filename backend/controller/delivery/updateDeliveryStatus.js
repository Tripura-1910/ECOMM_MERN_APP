const orderModel = require("../../models/orderModel")

const updateDeliveryStatus = async (req, res) => {

  try {

    const { orderId } = req.params
    const { deliveryStatus } = req.body

    const order = await orderModel.findById(orderId)

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found"
      })
    }

    order.deliveryStatus = deliveryStatus

    await order.save()

    res.json({
      success: true,
      message: "Delivery status updated successfully",
      data: order
    })

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    })

  }

}

module.exports = updateDeliveryStatus