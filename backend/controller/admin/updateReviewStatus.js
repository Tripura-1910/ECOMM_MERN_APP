const reviewModel = require("../../models/reviewModel");


// ================= UPDATE REVIEW STATUS (ADMIN) =================
const updateReviewStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    // validation
    const allowedStatus = [
      "approved",
      "rejected",
      "resolved",
      "flagged",
      "open"
    ];

    if (!allowedStatus.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status value"
      });
    }

    // find & update
    const updatedReview = await reviewModel.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!updatedReview) {
      return res.status(404).json({
        success: false,
        message: "Review not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Review status updated successfully",
      data: updatedReview
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  updateReviewStatus
}