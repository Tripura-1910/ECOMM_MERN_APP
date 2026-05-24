const categoryModel = require("../../models/categoryModel");


// Add new category
async function addNewCategory(req, res)  {
    try {

        const { categoryName } = req.body;

        // validation
        if (!categoryName) {
            return res.status(400).json({
                message: "Category name is required",
                error: true,
                success: false
            });
        }

        // check duplicate category
        const existingCategory = await categoryModel.findOne({
            categoryName: categoryName
        });

        if (existingCategory) {
            return res.json({
                message: "Category already exists",
                error: true,
                success: false
            });
        }

        const newCategory = new categoryModel({
            categoryName
            
        });

        console.log(req.body);


        const savedCategory = await newCategory.save();

        res.status(201).json({
            message: "Category added successfully",
            data: savedCategory,
            success: true,
            error: false
        });

    } catch (err) {
        res.status(400).json({
            message: err.message || "Server error",
            error: true,
            success: false
        });
    }
};

module.exports = addNewCategory
