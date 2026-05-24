const subscriberModel = require("../../models/suscriberModel");
const sendEmail = require("../../utils/sendEmail");


const subscriberController = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email)
      return res.status(400).json({ message: "Email required" });

    const exists = await subscriberModel.findOne({ email });

    if (exists)
      return res.json({ message: "Already subscribed ✅" });

    await subscriberModel.create({ email });

    // ✅ Send Welcome Email
    await sendEmail(
      email,
      "Welcome to Epic Store 🎉",
      `
        <h2>Welcome to Epic Store!</h2>
        <p>Thanks for subscribing.</p>
        <p>You will now receive:</p>
        <ul>
          <li>New product updates</li>
          <li>Exclusive promotions</li>
          <li>Special offers</li>
        </ul>
      `
    );

    res.json({ success: true, message: "Subscribed successfully!" });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

module.exports = subscriberController