const userAddressModel = require("../models/userAddressModel");

const addAddressController = async (req, res) => {
  try {
    const userId = req.userId;

    const address = new userAddressModel({
      ...req.body,
      userId,
    });

    const saveAddress = await address.save();

    res.json({
      message: "Address Added Successfully",
      success: true,
      error: false,
      data: saveAddress,
    });

  } catch (err) {
    res.status(500).json({
      message: err.message || err,
      success: false,
      error: true,
    });
  }
};

module.exports = addAddressController;