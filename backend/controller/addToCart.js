const cartModel = require("../models/cartProduct");
const productModel = require("../models/productModel");

const addToCartController = async (req, res) => {
  try {
    const { productId } = req.body;
    const currentUser = req.userId;

    // ================= CHECK PRODUCT STOCK =================
    const product = await productModel.findById(productId);

    if (!product) {
      return res.json({
        message: "Product not found",
        success: false,
        error: true,
      });
    }

    if (product.quantity === 0) {
      return res.json({
        message: "Out of stock! Product can't be added",
        success: false,
        error: true,
      });
    }

    // ================= CHECK IF ALREADY IN CART =================
    const isProductAvailable = await cartModel.findOne({
      productId,
      userId: currentUser, // IMPORTANT FIX
    });

    if (isProductAvailable) {
      return res.json({
        message: "Already exists in cart!",
        success: false,
        error: true,
      });
    }

    // ================= ADD TO CART =================
    const payload = {
      productId,
      quantity: 1,
      userId: currentUser,
    };

    const newAddToCart = new cartModel(payload);
    const saveProduct = await newAddToCart.save();

    return res.json({
      message: "Product added to cart",
      success: true,
      error: false,
      data: saveProduct,
    });

  } catch (err) {
    res.json({
      message: err?.message || err,
      success: false,
      error: true,
    });
  }
};

module.exports = addToCartController;