const { Ollama } = require("ollama");
const { logoutUser, openProfile, goHome, scrollUp, scrollDown, scrollLeft, scrollRight } = require("./ai/handlers/userHandler");
const { openCart, clearCart } = require("./ai/handlers/cartHandler");
const { openOrders, orderStatus } = require("./ai/handlers/orderHandler");
const { clearChat } = require("./ai/handlers/chatHandler");
const productModel = require("../../models/productModel");
const categoryModel = require("../../models/categoryModel");
const detectIntent = require("../Chatbot/ai/detectIntent")

const WAKE_WORDS = ["hey shop","hey assistant","ok shop"]

const ollama = new Ollama({
  host: "http://127.0.0.1:11434"
});

const aiAssistantController = async (req, res) => {

  try {

    const userId = req.userId || null;
    const { message, voice } = req.body;

    if (!message) {
      return res.json({
        success:false,
        reply:"Please enter a message.",
        voice: voice || false
      });
    }

    let msg = message.toLowerCase().trim();

    /* -------------------------------
       WAKE WORD DETECTION (VOICE ONLY)
    -------------------------------- */


    /* -------------------------------
       INTENT DETECTION
    -------------------------------- */

    const intent = detectIntent(msg);


    /* -------------------------------
       INTENT ROUTER (STRATEGY)
    -------------------------------- */

    switch(intent){

      case "LOGOUT":
        return logoutUser(res,voice);

      case "OPEN_CART":
        return openCart(userId,res,voice);

      case "CLEAR_CART":
        return clearCart(userId,res,voice);

      case "OPEN_ORDERS":
        return openOrders(userId,res,voice);

      case "ORDER_STATUS":
        return orderStatus(userId,res,voice);

      case "OPEN_PROFILE":
        return openProfile(userId,res,voice);

      case "CLEAR_CHAT":
        return clearChat(res,voice);

      case "OPEN_HOME":
        return goHome(res,voice);
      
     

    }


    /* -------------------------------
       PRODUCT NAME DETECTION
    -------------------------------- */



    /* -------------------------------
       CATEGORY DETECTION
    -------------------------------- */
const categories = await categoryModel.find({});

let detectedCategory = null;

const cleanMsg = msg.toLowerCase().trim();

for (const cat of categories) {

  const catName = cat.categoryName.toLowerCase();

  // remove plural "s"
  const singular = catName.endsWith("s") ? catName.slice(0, -1) : catName;

  // basic variations
  const variations = [
    catName,
    singular,
    catName.replace(/\s/g, ""), // gaming keyboard -> gamingkeyboard
    singular.replace(/\s/g, "")
  ];

  if (variations.some(v => cleanMsg.includes(v))) {
    detectedCategory = cat.categoryName;
    break;
  }

}

if (detectedCategory) {

  const products = await productModel
    .find({
      categoryName: new RegExp(detectedCategory, "i")
    })
    .limit(6)
    .select("productName sellingPrice productImage categoryName");

  if (!products.length) {

    return res.json({
      success: true,
      reply: `Sir, No products found in ${detectedCategory}.`,
      voice: voice || false
    });

  }

  return res.json({
    success: true,
    reply: `Got it, Here are some ${detectedCategory} products.`,
    products,
    action: "OPEN_CATEGORY",
    category: detectedCategory,
    voice: voice || false
  });

}


    /* -------------------------------
       AI FALLBACK
    -------------------------------- */

    const aiResponse = await ollama.chat({
      model:"llama3",
      messages:[
        {
          role:"system",
          content:"You are an ecommerce shopping assistant helping users find products, track orders, and shop online."
        },
        {
          role:"user",
          content:msg
        }
      ]
    });

    const reply =
      aiResponse?.message?.content ||
      "Sorry, I couldn't generate a response.";

    return res.json({
      success:true,
      reply,
      voice: voice || false
    });

  } catch(error){

    console.error("AI Assistant Error:",error);

    return res.status(500).json({
      success:false,
      reply:"⚠️ AI service error. Please try again later."
    });

  }

};

module.exports = aiAssistantController;