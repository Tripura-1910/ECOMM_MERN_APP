const userModel = require("../../models/userModel")

const updateSellerStatusController = async (req, res) => {

  try {

    const { id } = req.params
    const { isSellerApproved } = req.body

    const seller = await userModel.findById(id)

    if (!seller) {
      return res.status(404).json({
        success: false,
        message: "Seller not found"
      })
    }

    if (seller.role !== "SELLER") {
      return res.status(400).json({
        success: false,
        message: "User is not a seller"
      })
    }

    const updatedSeller = await userModel.findByIdAndUpdate(
      id,
      { isSellerApproved },
      { new: true }
    )

    res.json({
      success: true,
      message: "Seller status updated successfully",
      data: updatedSeller
    })

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    })

  }

}

module.exports = updateSellerStatusController