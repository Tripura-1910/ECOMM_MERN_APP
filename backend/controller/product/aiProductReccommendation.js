const orderModel = require("../../models/orderModel");
const productModel = require("../../models/productModel");

const aiProductRecommendationController = async (req, res) => {
  try {
    const userId = req.userId;

    if (!userId) {
      return res.json({
        success: false,
        message: "Please login to get recommendations",
      });
    }

    const orders = await orderModel.find({ userId });

    if (orders.length === 0) {
      return res.json({
        success: true,
        products: [],
        message: "No recommendations available yet",
      });
    }

    let categories = [];
    let purchasedProductIds = [];

    /* --------------------------------
       🔥 LOOP THROUGH ORDERS
    -------------------------------- */
    for (const order of orders) {
      for (const item of order.products) {

        if (!item.productId) continue;

        // ✅ FETCH REAL PRODUCT FROM DB
        const product = await productModel.findById(item.productId);

        if (!product) continue;

        purchasedProductIds.push(product._id);

        if (product.categoryName) {
          categories.push(product.categoryName.toLowerCase());
        }
      }
    }

    if (categories.length === 0) {
      return res.json({
        success: true,
        products: [],
        message: "No category data found from orders",
      });
    }

    const uniqueCategories = [...new Set(categories)];

    /* --------------------------------
       🔥 FIND RECOMMENDED PRODUCTS
    -------------------------------- */
    const recommendedProducts = await productModel.find({
      categoryName: { $in: uniqueCategories },
      _id: { $nin: purchasedProductIds },
    })
    .limit(8)
    .select("productName sellingPrice productImage categoryName");

    return res.json({
      success: true,
      products: recommendedProducts,
      source: "orders_db_based", // ✅ proof it's fixed
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Recommendation error",
    });
  }
};

module.exports = aiProductRecommendationController;