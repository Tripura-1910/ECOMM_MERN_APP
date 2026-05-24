
const bcrypt = require("bcryptjs");
const userModel = require("../../models/userModel");

const registerDeliveryAgent = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // 1. Validation
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All required fields must be filled",
      });
    }

    // 2. Check existing user
    const existingUser = await userModel.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email already registered",
      });
    }

    // 3. Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 4. Create delivery agent
    const newDeliveryAgent = new userModel({
      name,
      email,
      password: hashedPassword,
      role: "DELIVERY", // 🔥 FORCE ROLE HERE
    });

    await newDeliveryAgent.save();

    // 5. Response
    res.status(201).json({
      success: true,
      message: "Delivery agent registered successfully 🚚",
      data: {
        id: newDeliveryAgent._id,
        name: newDeliveryAgent.name,
        email: newDeliveryAgent.email,
        role: newDeliveryAgent.role,
      },
    });

  } catch (error) {
  console.error("🔥 Delivery Register Error:", error);

  res.status(500).json({
    success: false,
    message: error.message, // 👈 show actual error
  });
}
};

module.exports = registerDeliveryAgent;