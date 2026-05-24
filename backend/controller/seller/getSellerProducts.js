const productModel = require("../../models/productModel");

async function getSellerProductsController(req, res) {
  try {

    // ================= AUTH CHECK =================
    if (!req.userId) {
      return res.status(401).json({
        message: "Please login",
        success: false,
        error: true
      });
    }

 

    // ================= FETCH PRODUCTS =================
    const products = await productModel
      .find({ sellerId: req.userId })
      .sort({ createdAt: -1 });

    return res.json({
      data: products,
      success: true,
      error: false
    });

  } catch (err) {
    return res.status(500).json({
      message: err.message || "Something went wrong",
      success: false,
      error: true
    });
  }
}

module.exports = getSellerProductsController;