const orderModel = require("../../../../models/orderModel");


const openOrders = async (userId, res, voice) => {

  if(!userId){
    return res.json({
      success:false,
      reply:"Please login to view your orders.",
      voice
    });
  }

  return res.json({
    success:true,
    action:"OPEN_ORDERS",
    reply:"Opening your orders page...",
    voice
  });

};


const orderStatus = async (userId, res, voice) => {

  if(!userId){
    return res.json({
      success:false,
      reply:"Please login to check your orders.",
      voice
    });
  }

  const orders = await orderModel
    .find({ userId })
    .sort({ createdAt:-1 })
    .limit(3);

  if(!orders.length){
    return res.json({
      success:true,
      reply:"You don't have any orders yet.",
      voice
    });
  }

  const summary = orders.map(order => {

    return `Order #${order._id.toString().slice(-6)}
Status: ${order.orderStatus}
Delivery: ${order.deliveryStatus}
Total: ₹${order.totalAmount}`;

  }).join("\n\n");

  return res.json({
    success:true,
    reply:`Here are your recent orders:\n\n${summary}`,
    voice
  });

};

module.exports = {
  openOrders,
  orderStatus
};