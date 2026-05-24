const mongoose = require("mongoose");
const cartModel = require("../models/cartProduct");
const orderModel = require("../models/orderModel");
const productModel = require("../models/productModel");

const createOrderController = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const userId = req.userId;
    const { addressId, paymentMethod } = req.body;

    if (!addressId) {
      return res.json({
        success: false,
        message: "Address required",
      });
    }

    // ================= GET CART =================
    const cartItems = await cartModel
      .find({ userId })
      .populate("productId")
      .session(session);

    if (!cartItems.length) {
      return res.json({
        success: false,
        message: "Cart is empty",
      });
    }

    let subtotal = 0;

    // ================= STOCK VALIDATION =================
    for (const item of cartItems) {
      if (item.productId.quantity < item.quantity) {
        throw new Error(
          `${item.productId.productName} is out of stock or insufficient quantity`
        );
      }
    }

    // ================= BUILD PRODUCTS =================
    const products = cartItems.map((item) => {
      const price = item.productId.sellingPrice;
      const totalPrice = price * item.quantity;

      subtotal += totalPrice;

      return {
        productId: item.productId._id,
        productName: item.productId.productName,
        productImage: item.productId.productImage[0],
        price,
        quantity: item.quantity,
        totalPrice,
      };
    });

    const deliveryCharge = subtotal > 999 ? 0 : 60;
    const tax = Math.round(subtotal * 0.05);
    const totalAmount = subtotal + deliveryCharge + tax;

    // ================= REDUCE STOCK (IMPORTANT) =================
    for (const item of cartItems) {
      await productModel.updateOne(
        { _id: item.productId._id },
        { $inc: { quantity: -item.quantity } },
        { session }
      );
    }

    // ================= CREATE ORDER =================
    const newOrder = new orderModel({
      userId,
      addressId,
      products,
      subtotal,
      deliveryCharge,
      tax,
      totalAmount,
      paymentMethod,
      paymentStatus: paymentMethod === "COD" ? "pending" : "paid",
    });

    await newOrder.save({ session });

    // ================= CLEAR CART =================
    await cartModel.deleteMany({ userId }).session(session);

    // ================= COMMIT =================
    await session.commitTransaction();
    session.endSession();

    res.json({
      success: true,
      message: "Order placed successfully",
      data: newOrder,
    });

  } catch (error) {
    await session.abortTransaction();
    session.endSession();

    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = createOrderController;