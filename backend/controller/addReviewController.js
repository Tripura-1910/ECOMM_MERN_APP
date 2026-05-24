const reviewModel = require("../models/reviewModel")
const orderModel = require("../models/orderModel")
const productModel = require("../models/productModel")
const mongoose = require("mongoose")

const createReviewController = async (req, res) => {
    try {

        const userId = req.userId // from auth middleware
        const { productId, orderId, rating, comment } = req.body

        // -----------------------------
        // 1. Validate input
        // -----------------------------
        if(!productId || !orderId || !rating){
            return res.json({
                success:false,
                message:"Missing required fields"
            })
        }

        // -----------------------------
        // 2. Verify order belongs to user
        // -----------------------------
        const order = await orderModel.findOne({
            _id: orderId,
            userId: userId
        });

        if(!order){
            return res.json({
                success:false,
                message:"Order not found"
            });
        }

      

        // -----------------------------
        // 4. Prevent duplicate review
        // -----------------------------
        const existingReview = await reviewModel.findOne({
            userId,
            productId,
            orderId
        });

        if(existingReview){
            return res.json({
                success:false,
                message:"You already reviewed this product"
            });
        }

        // -----------------------------
        // 5. Save review
        // -----------------------------

        const product = await productModel.findById(productId);


        const sellerId = product.sellerId;


        const review = new reviewModel({
            userId,
            productId,
            orderId,
            rating,
            comment,
            sellerId
        });

        await review.save();

        // -----------------------------
        // 6. Recalculate product rating
        // -----------------------------
        const stats = await reviewModel.aggregate([
            {
                $match: {
                    productId: new mongoose.Types.ObjectId(productId)
                }
            },
            {
                $group: {
                    _id: "$productId",
                    avgRating: { $avg: "$rating" },
                    totalReviews: { $sum: 1 }
                }
            }
        ]);

        // -----------------------------
        // 7. Update product rating cache
        // -----------------------------
        if(stats.length > 0){
            await productModel.findByIdAndUpdate(productId,{
                averageRating: stats[0].avgRating,
                totalReviews: stats[0].totalReviews
            });
        }

        res.json({
            success:true,
            message:"Review added successfully",
            data: review
        });

    } catch (err) {
        res.status(500).json({
            success:false,
            error:true,
            message: err.message
        });
    }
}

module.exports = createReviewController