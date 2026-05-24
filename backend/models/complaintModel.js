const mongoose = require("mongoose")

const complaintSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },

    orderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "order",
      required: true,
    },

    sellerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user"
   },

    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "product",
      required: true,
    },

    message: {
      type: String,
      required: true,
      trim: true,
    },

    status: {
      type: String,
      enum: ["pending", "resolved", "rejected"],
      default: "pending",
    },

    // ✅ ADMIN REPLY FIELD
    adminReply: {
      type: String,
      default: "",
    },

    sellerReply: {
     type: String,
     default: ""
     },

    

    repliedAt: Date,
  },
  { timestamps: true }
)

const ComplaintModel = mongoose.model("complaint",complaintSchema)

module.exports = ComplaintModel

