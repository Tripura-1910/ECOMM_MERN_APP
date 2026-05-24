const nodemailer = require("nodemailer");
const UAParser = require("ua-parser-js"); // Run: npm install ua-parser-js

/**
 * THE MAILER SERVICE
 * @param {string} email - Recipient email address
 * @param {object} req - The Express request object (used to extract IP and Device)
 */
const sendLoginEmail = async (email, req) => {
  // 1. AUTO-EXTRACT METADATA FROM REQUEST
  const parser = new UAParser(req.headers["user-agent"]);
  const ua = parser.getResult();

  const ip = req.headers["x-forwarded-for"] || req.socket.remoteAddress || "Unknown IP";
  const device = `${ua.browser.name || "Browser"} on ${ua.os.name || "OS"} ${ua.os.version || ""}`.trim();
  const timestamp = new Date().toLocaleString();

  // 2. CONFIGURE TRANSPORTER
  const transporter = nodemailer.createTransport({
    service: "gmail",
    pool: true,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  // 3. EMAIL CONTENT
  const mailOptions = {
    from: `"Epic Store" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "🔒 Security Alert: New Login Detected",
    text: `New login detected at ${timestamp}. Device: ${device} (IP: ${ip})`,
    html: `
  <div style="background-color: #f4f4f7; padding: 40px 10px; font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
    <div style="max-width: 500px; margin: 0 auto; background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.08);">
      
      <div style="background-color: #121212; padding: 30px; text-align: center;">
        <h1 style="color: #ffffff; margin: 0; font-size: 28px; letter-spacing: -1px; font-weight: 700;">EPIC STORE</h1>
      </div>

      <div style="padding: 40px 30px;">
        <div style="text-align: center; margin-bottom: 30px;">
          <div style="display: inline-block; background-color: #fff5f5; border-radius: 50%; padding: 15px; margin-bottom: 15px;">
             <span style="font-size: 30px;">🔒</span>
          </div>
          <h2 style="color: #1a1a1a; margin: 0; font-size: 22px; font-weight: 700;">New Login Detected</h2>
          <p style="color: #666; margin-top: 10px; font-size: 15px; line-height: 1.5;">We noticed a login to your account from a new device or location.</p>
        </div>

        <div style="background-color: #f8f9fc; border: 1px solid #edf2f7; border-radius: 12px; padding: 20px; margin-bottom: 30px;">
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 8px 0; color: #718096; font-size: 13px; text-transform: uppercase; font-weight: 600; width: 100px;">Time</td>
              <td style="padding: 8px 0; color: #2d3748; font-size: 15px; font-weight: 500;">${timestamp}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #718096; font-size: 13px; text-transform: uppercase; font-weight: 600;">Device</td>
              <td style="padding: 8px 0; color: #2d3748; font-size: 15px; font-weight: 500;">${device}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #718096; font-size: 13px; text-transform: uppercase; font-weight: 600;">Location</td>
              <td style="padding: 8px 0; color: #2d3748; font-size: 15px; font-weight: 500;">${ip}</td>
            </tr>
          </table>
        </div>

        <div style="text-align: center;">
          <a href="${process.env.FRONTEND_URL}/reset-password" 
             style="display: inline-block; background-color: #0074e4; color: #ffffff; padding: 16px 35px; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 16px; transition: background-color 0.3s ease;">
             Secure My Account
          </a>
          <p style="margin-top: 25px; color: #a0aec0; font-size: 13px;">
            If this was you, you can safely ignore this email.
          </p>
        </div>
      </div>

      <div style="background-color: #f7fafc; padding: 20px; text-align: center; border-top: 1px solid #edf2f7;">
        <p style="color: #a0aec0; font-size: 12px; margin: 0;">&copy; 2026 Epic Store. All rights reserved.</p>
      </div>
    </div>
  </div>
`,
  };

  // 4. SEND
  try {
    const info = await transporter.sendMail(mailOptions);
    console.log(`✅ Login alert sent: ${info.messageId}`);
    return { success: true };
  } catch (error) {
    console.error(`❌ Mailer Error: ${error.message}`);
    return { success: false, error: error.message };
  }
};

module.exports = sendLoginEmail;