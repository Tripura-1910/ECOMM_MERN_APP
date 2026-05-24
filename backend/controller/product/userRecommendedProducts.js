const orderModel = require("../../models/orderModel")
const productModel = require("../../models/productModel")

const getRecommendedProductsController = async (req, res) => {
  try {

    const userId = req.userId; // from auth middleware

    // 1️⃣ Find orders of this user
    const orders = await orderModel.find({ userId })

    if (!orders.length) {
      return res.json({
        success: true,
        message: "No order history found",
        data: []
      });
    }

    // 2️⃣ Extract purchased productIds
    let purchasedProductIds = []

    orders.forEach(order => {
      order.products.forEach(item => {
        purchasedProductIds.push(item.productId)
      });
    });

    // remove duplicates
    purchasedProductIds = [...new Set(purchasedProductIds)]

    // 3️⃣ Get categories of purchased products
    const purchasedProducts = await productModel.find({
      _id: { $in: purchasedProductIds }
    });

    const categories = [...new Set(purchasedProducts.map(p => p.categoryName))]

    // 4️⃣ Fetch recommended products
    const recommendedProducts = await productModel.find({
      categoryName: { $in: categories },
      _id: { $nin: purchasedProductIds }
    })
    .sort({ createdAt: -1 })
    .limit(12)

    res.json({
      success: true,
      message: "Recommended products fetched successfully",
      data: recommendedProducts
    })

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Error fetching recommended products"
    })
  }
}

module.exports = getRecommendedProductsController