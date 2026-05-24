const UserModel = require("../../models/userModel");
const ProductModel = require("../../models/productModel");
const OrderModel = require("../../models/orderModel");

const getDashboardStatsController = async (req, res) => {
  try {

    // ================= USERS COUNT =================
    const totalUsers = await UserModel.countDocuments();

    // ================= PRODUCTS COUNT =================
    const totalProducts = await ProductModel.countDocuments();

    // ================= DELIVERED ORDERS REVENUE =================
    const revenueResult = await OrderModel.aggregate([
      {
        $match: { deliveryStatus: "delivered" }
      },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: "$totalAmount" },
          totalDeliveredOrders: { $sum: 1 }
        }
      }
    ]);

    const totalRevenue =
      revenueResult.length > 0
        ? revenueResult[0].totalRevenue
        : 0;

    const totalDeliveredOrders =
      revenueResult.length > 0
        ? revenueResult[0].totalDeliveredOrders
        : 0;

    // ================= RESPONSE =================
    res.json({
      success: true,
      data: {
        totalUsers,
        totalProducts,
        totalRevenue,
        totalDeliveredOrders
      }
    });

  } catch (err) {
    console.log(err);

    res.status(500).json({
      success: false,
      message: "Dashboard stats error"
    });
  }
};

module.exports = getDashboardStatsController