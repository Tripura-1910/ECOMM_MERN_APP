const userModel = require("../../models/userModel")

const getDeliveryAgents = async (req, res) => {

  try {

    const agents = await userModel.find({
      role: "DELIVERY"
    }).select("_id name email")

    res.json({
      success: true,
      data: agents
    })

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    })

  }

}

module.exports = getDeliveryAgents