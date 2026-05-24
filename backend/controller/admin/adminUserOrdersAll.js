const orderModel = require("../../models/orderModel");

const getAllOrdersAdminController = async (req, res) => {
  try {

    // ================= GET ALL ORDERS =================
    const orders = await orderModel
      .find({})
      .populate({
        path: "userId",
        select: "name email profilePic"
      })
      .populate({
        path: "addressId",
        select:
          "fullName phoneNumber address city state pincode country",
      })
      .sort({ createdAt: -1 }); // newest first

    res.json({
      success: true,
      data: orders,
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = getAllOrdersAdminController