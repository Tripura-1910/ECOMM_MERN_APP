const productModel = require("../../models/productModel")
const orderModel = require("../../models/orderModel")

const getSellerOrdersController = async (req, res) => {
  try {
    const sellerId = req.userId;

    if (!sellerId) {
      return res.status(401).json({
        message: "Unauthorized",
        success: false,
        error: true
      });
    }

    // 1️⃣ Get all product IDs of this seller
    const sellerProducts = await productModel.find({ sellerId }).select("_id");

    const sellerProductIds = sellerProducts.map(p => p._id);

    if (sellerProductIds.length === 0) {
      return res.json({
        message: "No orders found",
        success: true,
        error: false,
        data: []
      });
    }

    // 2️⃣ Find orders containing seller products
    const orders = await orderModel.find({
      "products.productId": { $in: sellerProductIds }
    })
      .populate("userId", "name email").populate("addressId")
      .populate("products.productId");

    // 3️⃣ Filter only seller's products per order
    const formattedOrders = orders.map(order => {
      const sellerProductsOnly = order.products.filter(item =>
        sellerProductIds.some(
          id => id.toString() === item.productId._id.toString()
        )
      );

      return {
        orderId: order._id,
        customer: order.userId,
        address: order.addressId,
        orderStatus: order.orderStatus,
        paymentStatus: order.paymentStatus,
        totalAmount: order.totalAmount,
        createdAt: order.createdAt,
        products: sellerProductsOnly
      };
    });

    return res.json({
      message: "Seller orders fetched successfully",
      success: true,
      error: false,
      data: formattedOrders
    });

  } catch (err) {
    return res.status(500).json({
      message: err.message || "Something went wrong",
      success: false,
      error: true
    });
  }
};

module.exports = getSellerOrdersController