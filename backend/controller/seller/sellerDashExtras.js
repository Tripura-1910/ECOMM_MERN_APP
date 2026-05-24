
const ProductModel = require("../../models/productModel");
const OrderModel = require("../../models/orderModel");
const ComplaintModel = require("../../models/complaintModel");

const sellerDashboardExtrasController = async (req, res) => {
  try {
    const sellerId = req.userId;

    if (!sellerId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized"
      });
    }


    /* ================= GET SELLER PRODUCT IDS ================= */
    const sellerProducts = await ProductModel.find({ sellerId }).select("_id");

    // ✅ KEEP AS ObjectId (DO NOT convert to string)
    const sellerProductIds = sellerProducts.map(p => p._id);

    /* ================= RECENT ORDERS ================= */
    let recentOrders = [];
    let totalOrders = 0;

    if (sellerProductIds.length > 0) {

      const query = {
        products: {
          $elemMatch: {
            productId: { $in: sellerProductIds }
          }
        }
      };

      // ✅ Fetch recent orders
      const orders = await OrderModel.find(query)
        .populate("userId", "name")
        .sort({ createdAt: -1 })
        .limit(5);

      // ✅ Count total orders
      totalOrders = await OrderModel.countDocuments(query);

      recentOrders = orders.map(order => ({
        _id: order._id,
        customerName: order.userId?.name || "Unknown",
        totalAmount: order.totalAmount,
        createdAt: order.createdAt
      }));
    }

    /* ================= PENDING COMPLAINTS COUNT ================= */
    const pendingComplaints = await ComplaintModel.countDocuments({
      sellerId,
      status: "pending"
    });

    return res.json({
      success: true,
      data: {
        recentOrders,
        totalOrders,          // ✅ added
        pendingComplaints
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

module.exports = sellerDashboardExtrasController;