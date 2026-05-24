const ProductModel = require("../../models/productModel")
const OrderModel = require("../../models/orderModel")

const sellerStatisticsController = async (req, res) => {
  try {
    const sellerId = req.userId;

    if (!sellerId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized"
      });
    }

    /* ================= TOTAL PRODUCTS ================= */
    const totalProducts = await ProductModel.countDocuments({
      sellerId
    });

    /* ================= GET SELLER PRODUCT IDS ================= */
    const sellerProducts = await ProductModel.find({ sellerId }).select("_id");
    const sellerProductIds = sellerProducts.map(p => p._id);

    if (sellerProductIds.length === 0) {
      return res.json({
        success: true,
        data: {
          totalProducts,
          totalOrders: 0,
          totalEarnings: 0
        }
      });
    }

    /* ================= FETCH RELEVANT ORDERS ================= */
    const orders = await OrderModel.find({
      "products.productId": { $in: sellerProductIds }
    });

    let totalOrders = 0;
    let totalEarnings = 0;

    orders.forEach(order => {

      // Count only delivered orders
      if (order.deliveryStatus === "delivered") {
        totalOrders += 1;
      }

      // Calculate seller earnings per item
      order.products.forEach(item => {
        if (
          sellerProductIds.some(
            id => id.toString() === item.productId.toString()
          )
        ) {
          totalEarnings += item.price * item.quantity;
        }
      });

    });

    return res.json({
      success: true,
      data: {
        totalProducts,
        totalOrders,
        totalEarnings
      }
    });

  } catch (err) {
    console.log(err);
    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};

module.exports = sellerStatisticsController