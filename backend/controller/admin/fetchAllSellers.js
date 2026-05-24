const userModel = require("../../models/userModel")

const getAllSellersController = async (req,res) => {

  try{

    const sellers = await userModel
      .find({ role: "SELLER" })
      .select("-password")   // hide password
      .sort({ createdAt: -1 })

    res.json({
      success: true,
      error: false,
      data: sellers
    })

  }catch(error){

    res.status(500).json({
      success:false,
      error:true,
      message:error.message
    })

  }

}

module.exports = getAllSellersController