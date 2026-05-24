const userAddressModel = require("../models/userAddressModel");


const updateAddressController = async (req, res) => {
  try {
    const userId = req.userId;
    const addressId = req.body._id;

    const updateAddress = await userAddressModel.updateOne(
      {
        _id: addressId,
        userId: userId, // security check
      },
      {
        $set: req.body,
      }
    );

    res.json({
      message: "Address Updated Successfully",
      success: true,
      error: false,
      data: updateAddress,
    });

  } catch (err) {
    res.status(500).json({
      message: err.message || err,
      success: false,
      error: true,
    });
  }
};

module.exports = updateAddressController;