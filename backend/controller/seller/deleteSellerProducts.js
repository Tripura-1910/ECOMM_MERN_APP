async function sellerDeleteProductController(req, res) {
  try {

    if (req.role !== "SELLER") {
      throw new Error("Unauthorized access");
    }

    const { productId } = req.params;

    const product = await productModel.findById(productId);

    if (!product) {
      throw new Error("Product not found");
    }

    // 🔐 Ensure seller owns it
    if (product.sellerId.toString() !== req.userId) {
      throw new Error("You cannot delete this product");
    }

    await productModel.findByIdAndDelete(productId);

    res.json({
      success: true,
      error: false,
      message: "Product deleted successfully"
    });

  } catch (err) {
    res.status(400).json({
      message: err.message,
      success: false,
      error: true
    });
  }
}

module.exports = sellerDeleteProductController