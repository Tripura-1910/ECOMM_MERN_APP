const subscriberModel = require("../models/suscriberModel")
const sendEmail = require("../utils/sendEmail")
const productModel = require("../models/productModel")

async function UploadProductController(req, res) {
  try {

    // ================= SAVE PRODUCT =================
    const uploadProduct = new productModel({
          ...req.body,
          sellerId: req.userId   // 🔥 auto assign seller
        })
    
    const saveProduct = await uploadProduct.save()

    // ================= FETCH SUBSCRIBERS =================
    const subscribers = await subscriberModel.find({ isActive: true });

    // ================= EMAIL TEMPLATE =================
    const productHTML = `
      <div style="font-family:Arial;padding:20px">
        <h2>🔥 New Product Added to Epic Store!</h2>

        <h3>${saveProduct.productName}</h3>

        <img 
          src="${saveProduct.productImage?.[0] || ""}" 
          width="250"
          style="border-radius:10px;margin:10px 0;"
        />

        <p>${saveProduct.description}</p>

        <h4>Price: ₹${saveProduct.sellingPrice}</h4>

        <p>
          🎉 Special launch promotion available now!
        </p>

        <a 
          href="http://localhost:3000/product/${saveProduct._id}"
          style="
            display:inline-block;
            padding:10px 18px;
            background:black;
            color:white;
            text-decoration:none;
            border-radius:6px;
            margin-top:10px;
          "
        >
          View Product
        </a>

        <p style="margin-top:20px;color:gray;">
          You received this email because you subscribed to Epic Store updates.
        </p>
      </div>
    `;

    // ================= SEND EMAIL TO ALL =================
    for (const sub of subscribers) {
      try {
        await sendEmail(
          sub.email,
          "🚀 New Product Launch - Epic Store",
          productHTML
        );
      } catch (mailError) {
        console.log("Mail failed for:", sub.email);
      }
    }

    // ================= RESPONSE =================
    res.status(201).json({
      message: "Product uploaded & promotion emails sent successfully.",
      error: false,
      success: true,
      data: saveProduct,
    });

  } catch (err) {
    res.status(400).json({
      message: err.message || err,
      error: true,
      success: false,
    });
  }
}

module.exports = UploadProductController