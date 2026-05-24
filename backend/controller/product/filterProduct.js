const productModel = require("../../models/productModel")

const filterProductController = async (req, res) => {
  try {

    let categoryList = req?.body?.categoryName

    // ✅ must be an array with values
    if (!Array.isArray(categoryList) || categoryList.length === 0) {
      return res.status(200).json({
        data: [],
        message: "No category selected",
        success: true,
        error: false
      })
    }

    // ✅ normalize categories (match DB lowercase)
    const normalizedCategories = categoryList
      .filter(Boolean)
      .map(cat => cat.toLowerCase())

    const products = await productModel
      .find({
        categoryName: { $in: normalizedCategories }
      })
      .lean()

    res.status(200).json({
      data: products,
      message: "Filtered products",
      success: true,
      error: false
    })

  } catch (error) {

    console.error("Filter Product Error:", error)

    res.status(500).json({
      message: error.message || "Server Error",
      success: false,
      error: true
    })
  }
}

module.exports = filterProductController