const categoryModel = require("../../models/categoryModel")

async function updateCategoryController(req, res) {
  try {
    const { id, categoryName } = req.body;

    if (!id || !categoryName) {
      return res.status(400).json({
        success: false,
        message: "Category ID and name are required"
      });
    }

    // Normalize name
    const normalizedName = categoryName.trim().toLowerCase();

    // Check if category exists
    const existingCategory = await categoryModel.findById(id);

    if (!existingCategory) {
      return res.status(404).json({
        success: false,
        message: "Category not found"
      });
    }

    // Optional: prevent duplicate category names
    const duplicate = await categoryModel.findOne({
      categoryName: normalizedName,
      _id: { $ne: id }
    });

    if (duplicate) {
      return res.status(400).json({
        success: false,
        message: "Category already exists"
      });
    }

    existingCategory.categoryName = normalizedName;
    await existingCategory.save();

    return res.json({
      success: true,
      message: "Category updated successfully",
      data: existingCategory
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Something went wrong"
    });
  }
}

module.exports  = updateCategoryController