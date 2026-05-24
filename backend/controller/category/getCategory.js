const categoryModel = require("../../models/categoryModel");

async function getCategory(req, res) {

  try {

    const categories = await categoryModel.find().sort({ createdAt: -1 });

    return res.json({
      message: "Categories fetched",
      success: true,
      error: false,
      data: categories
    })

  } catch (err) {
    return res.status(500).json({
      message: err.message,
      success: false,
      error: true
    })
  }
}

module.exports = getCategory
