const ComplaintModel = require("../../models/complaintModel");

const updateSellerComplaintController = async (req, res) => {
  try {
    const sellerId = req.userId;
    const { complaintId } = req.params;
    const { status, sellerReply } = req.body;

    if (!sellerId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    // 1️⃣ Find complaint
    const complaint = await ComplaintModel.findById(complaintId);

    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: "Complaint not found",
      });
    }

    // 2️⃣ Ensure complaint belongs to this seller
    if (complaint.sellerId.toString() !== sellerId.toString()) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to update this complaint",
      });
    }

    // 3️⃣ Validate status
    const allowedStatuses = ["pending", "resolved", "rejected"];

    if (status && !allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid complaint status",
      });
    }

    // 4️⃣ Optional: Prevent changing resolved complaints
   // if (complaint.status === "resolved") {
    //  return res.status(400).json({
     //   success: false,
     //   message: "Resolved complaints cannot be modified",
     // });
    //}

    // 5️⃣ Update fields
    if (status) complaint.status = status;
    if (sellerReply !== undefined) complaint.sellerReply = sellerReply;

    await complaint.save();

    return res.json({
      success: true,
      message: "Complaint updated successfully",
      data: complaint,
    });

  } catch (err) {
    console.log(err);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

module.exports = updateSellerComplaintController