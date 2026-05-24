const complaintModel = require("../models/complaintModel")


const getUserComplaints = async (req,res) => {

  try {

    const complaints = await complaintModel
      .find({ userId: req.userId })
      .populate("productId","productName productImage")
      .sort({ createdAt: -1 });

    res.json({
      success:true,
      data:complaints
    });

  } catch(err){
    res.status(500).json({
      success:false,
      message:"Server error"
    });
  }
}

module.exports = getUserComplaints