const userAddressModel = require("../models/userAddressModel")

const deleteAddressController = async (req, res) => {
  try {
    const userId = req.userId;
    const addressId = req.body._id;

    await userAddressModel.deleteOne({
      _id: addressId,
      userId,
    });

    res.json({
      message: "Address Deleted",
      success: true,
      error: false,
    });

  } catch (err) {
    res.status(500).json({
      message: err.message || err,
      success: false,
      error: true,
    });
  }
};

module.exports = deleteAddressController;