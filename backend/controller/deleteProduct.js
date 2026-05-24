const productModel = require("../models/productModel");

async function deleteProductController(req, res) {
  try {

    const { _id } = req.body;

    // validation
    if (!_id) {
      return res.status(400).json({
        success: false,
        message: "Product id is required"
      });
    }

    // delete product (returns deleted document)
    const deletedProduct = await productModel.findByIdAndDelete(_id);

    // check existence
    if (!deletedProduct) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Product deleted successfully",
      data: deletedProduct
    });

  } catch (error) {
    console.error("Delete Product Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while deleting product",
      error: error.message
    });
  }
}

module.exports = deleteProductController;
