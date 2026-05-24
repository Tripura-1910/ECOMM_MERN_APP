const userModel = require('../models/userModel');

async function updateProfilePicController(req, res) {
    try {

        const userId = req.userId;
        const { profilePic } = req.body.profilePic;

        if (!userId) {
            throw new Error("Unauthorized");
        }

        if (!profilePic) {
            throw new Error("Please provide profile image");
        }

        // 🔴 Check payload size (same logic as signup)
        const sizeInBytes = Buffer.byteLength(profilePic, 'base64');
        const sizeInMB = sizeInBytes / (1024 * 1024);

        if (sizeInMB > 10) {   // same 10MB limit as signup
            throw new Error("Profile image is too large. Please upload an image smaller than 10MB.");
        }

        const updatedUser = await userModel.findByIdAndUpdate(
            userId,
            { profilePic: profilePic },
            { new: true }
        );

        if (!updatedUser) {
            throw new Error("User not found");
        }

        res.status(200).json({
            data: updatedUser,
            success: true,
            error: false,
            message: "Profile picture updated successfully.",
        });

    } catch (err) {

        if (err.type === 'entity.too.large') {
            return res.status(413).json({
                message: "Image upload failed. File size is too large.",
                error: true,
                success: false,
            });
        }

        res.status(400).json({
            message: err.message || "Something went wrong",
            error: true,
            success: false,
        });
    }
}

module.exports = updateProfilePicController