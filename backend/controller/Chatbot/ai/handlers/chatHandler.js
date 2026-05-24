const clearChat = async (res, voice) => {

  return res.json({
    success:true,
    action:"CLEAR_CHAT",
    reply:"Chat cleared. How can I help you now?",
    voice
  });

};

module.exports = {
  clearChat
}