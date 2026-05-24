const userAddressModel = require("../models/userAddressModel");


const getUserAddressController = async (req, res) => {
  try {
    const userId = req.userId

    const addressList = await userAddressModel
      .find({ userId })
      .sort({ createdAt: -1 })

    res.json({
      message: "User Address List",
      success: true,
      error: false,
      data: addressList,
    });

  } catch (err) {
    res.status(500).json({
      message: err.message || err,
      success: false,
      error: true,
    })
  }
}

module.exports = getUserAddressController;