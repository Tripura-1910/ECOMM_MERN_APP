const orderModel = require("../../models/orderModel");

const assignDeliveryAgent = async (req, res) => {

  const { orderId } = req.params;
  const { deliveryAgentId } = req.body;

  const order = await orderModel.findByIdAndUpdate(
    orderId,
    {
      deliveryAgentId: deliveryAgentId,
      deliveryStatus: "assigned"
    },
    { new: true }
  );

  if (!order) {
    return res.json({
      success: false,
      message: "Order not found"
    });
  }

  res.json({
    success: true,
    message: "Delivery agent assigned",
    data: order
  });

}


module.exports = assignDeliveryAgent