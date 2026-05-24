const ComplaintModel = require("../../models/complaintModel")

const updateComplaintStatusController = async (req, res) => {
  try {

    const { complaintId, status } = req.body

    await ComplaintModel.findByIdAndUpdate(
      complaintId,
      { status }
    );

    res.json({
      success: true,
      message: "Status updated"
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};

module.exports = updateComplaintStatusController