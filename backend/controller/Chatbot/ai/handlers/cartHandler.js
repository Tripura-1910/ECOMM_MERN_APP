const cartModel = require("../../../../models/cartProduct");


const openCart = async (userId,res,voice) => {

  if(!userId){
    return res.json({
      success:false,
      reply:"Please login to view your cart.",
      voice
    });
  }

  return res.json({
    success:true,
    action:"OPEN_CART",
    reply:"Opening your cart...",
    voice
  });

};

const clearCart = async (userId,res,voice) => {

  if(!userId){
    return res.json({
      success:false,
      reply:"Please login first.",
      voice
    });
  }

  await cartModel.deleteMany({userId});

  return res.json({
    success:true,
    action:"CLEAR_CART",
    reply:"Your cart has been cleared.",
    voice
  });

};

module.exports = {
  openCart,
  clearCart
};