const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },

    // selected address
    addressId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "userAddress",
      required: true,
    },

    // invoice snapshot
    products: [
      {
        productId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "product",
        },
        sellerId : { 
          type: mongoose.Schema.Types.ObjectId, 
          ref: "user" 
        },
        productName: String,
        productImage: String,
        price: Number,
        quantity: Number,
        totalPrice: Number,
      },
    ],

    subtotal: Number,
    deliveryCharge: Number,
    tax: Number,
    totalAmount: Number,

    paymentMethod: {
      type: String,
      enum: ["COD", "ONLINE","UPI"],
      default: "COD",
    },

    paymentStatus: {
      type: String,
      enum: ["pending", "paid"],
      default: "pending",
    },

    orderStatus: {
      type: String,
      enum: ["placed", "processing", "shipped", "delivered", "cancelled","returned","finished"],
      default: "placed",
    },

    deliveryAgentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      default: null,
    },

    deliveryStatus : {
      type : String,
      enum : [
        "returned",
        "not_assigned",
        "assigned",
        "out_for_delivery",
        "delivered",
        "pickup_failed",
        "delivery_failed",
        "picked_up"
      ],
      default : "not_assigned"
    }
  },
  {
    timestamps: true,
  }
);

const orderModel = mongoose.model("order", orderSchema);

module.exports = orderModel