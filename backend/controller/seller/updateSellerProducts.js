const productModel = require("../../models/productModel");

async function sellerUpdateProductController(req, res) {
  try {

    const { productId } = req.params;

    const product = await productModel.findById(productId);

    if (!product) {
      throw new Error("Product not found");
    }

    // 🔐 Ensure seller owns the product
    if (product.sellerId.toString() !== req.userId) {
      throw new Error("You cannot edit this product");
    }

    const updatedProduct = await productModel.findByIdAndUpdate(
      productId,
      req.body,
      { new: true }
    );

    res.json({
      data: updatedProduct,
      success: true,
      error: false,
      message: "Product updated successfully"
    });

  } catch (err) {
    res.status(400).json({
      message: err.message,
      success: false,
      error: true
    });
  }
}

module.exports = sellerUpdateProductController