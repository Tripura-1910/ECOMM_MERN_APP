const productModel = require("../../models/productModel");

const getLatestProductsController = async (req, res) => {
  try {

    const limit = parseInt(req.query.limit) || 20; 

    const products = await productModel
      .find({})
      .sort({ createdAt: -1 })   // latest first
      .limit(limit);

    res.status(200).json({
      success: true,
      message: "Latest products fetched successfully",
      data: products
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Error fetching latest products"
    });
  }
};

module.exports = getLatestProductsController;