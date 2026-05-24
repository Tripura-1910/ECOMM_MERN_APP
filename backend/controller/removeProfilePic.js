const userModel = require("../models/userModel");

async function removeProfilePicController(req, res) {
    try {

        const userId = req.userId;

        if (!userId) {
            throw new Error("Unauthorized");
        }

        const updatedUser = await userModel.findByIdAndUpdate(
            userId,
            { profilePic: "" },
            { new: true }
        );

        res.status(200).json({
            data: updatedUser,
            success: true,
            error: false,
            message: "Profile picture removed successfully.",
        });

    } catch (err) {

        res.status(400).json({
            message: err.message || "Something went wrong",
            error: true,
            success: false,
        });
    }
}

module.exports =  removeProfilePicController;