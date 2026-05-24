const ComplaintModel = require("../../models/complaintModel")

const replyComplaintController = async (req, res) => {
  try {

    const { complaintId, reply } = req.body;

    if (!reply) {
      return res.json({
        success: false,
        message: "Reply message required"
      });
    }

    const complaint = await ComplaintModel.findByIdAndUpdate(
      complaintId,
      {
        adminReply: reply,
        status: "resolved",
        repliedAt: new Date()
      },
      { new: true }
    );

    if (!complaint) {
      return res.json({
        success: false,
        message: "Complaint not found"
      });
    }

    res.json({
      success: true,
      message: "Reply submitted successfully",
      data: complaint
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};

module.exports = replyComplaintController