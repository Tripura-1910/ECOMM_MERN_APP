const categoryModel = require("../../models/categoryModel")


async function getAllCategories(req, res) {
    try {

        const allCategories = await categoryModel.find()

        res.json({
            message: "All categories fetched successfully",
            success: true,
            error: false,
            data: allCategories
        })

    } catch (err) {
        res.json({
            message: err.message || err,
            success: false,
            error: true
        })
    }
}

module.exports = getAllCategories