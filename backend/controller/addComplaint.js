const ComplaintModel = require("../models/complaintModel");
const orderModel = require("../models/orderModel");
const ProductModel = require("../models/productModel");

const addComplaintController = async (req, res) => {
  try {
    const userId = req.userId;
    const { orderId, productId, message } = req.body;

    if (!message) {
      return res.json({
        success: false,
        message: "Complaint message required",
      });
    }

    // ✅ verify order belongs to user and delivered
    const order = await orderModel.findOne({
      _id: orderId,
      userId,
      deliveryStatus: "delivered",
    });

    if (!order) {
      return res.json({
        success: false,
        message: "Invalid order",
      });
    }

    // ✅ verify product exists inside that order
    const productExistsInOrder = order.products.some(
      (item) => item.productId.toString() === productId
    );

    if (!productExistsInOrder) {
      return res.json({
        success: false,
        message: "Product not found in this order",
      });
    }

    // ✅ get product to extract sellerId
    const product = await ProductModel.findById(productId);

    if (!product) {
      return res.json({
        success: false,
        message: "Product not found",
      });
    }

    const sellerId = product.sellerId;

    // ✅ prevent duplicate complaints
    const existingComplaint = await ComplaintModel.findOne({
      userId,
      orderId,
      productId,
    });

    if (existingComplaint) {
      return res.json({
        success: false,
        message: "Complaint already submitted",
      });
    }

    // ✅ create complaint with sellerId
    const newComplaint = new ComplaintModel({
      userId,
      sellerId,
      orderId,
      productId,
      message,
    });

    await newComplaint.save();

    res.json({
      success: true,
      message: "Complaint submitted successfully",
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

module.exports = addComplaintController