const openProfile = async (userId, res, voice) => {

  if(!userId){
    return res.json({
      success:false,
      reply:"Please login to view your profile.",
      voice
    });
  }

  return res.json({
    success:true,
    action:"OPEN_PROFILE",
    reply:"Opening your profile...",
    voice
  });

};


const logoutUser = async (res, voice) => {

  return res.json({
    success:true,
    action:"LOGOUT",
    reply:"Logging out now.",
    voice
  });

};


const goHome = async(res,voice) => {
  return res.json({
    success: true,
    action: "OPEN_HOME",
    reply: "Opening Homepage for you..",
    voice
  })
}

const scrollUp = async(res,voice) => {
   return res.json({
    success: true,
    action: "SCROLL_UP",
    reply: "Scrolling up....",
    voice
  })
}

const scrollDown = async(res,voice) => {
   return res.json({
    success: true,
    action: "SCROLL_DOWN",
    reply: "Scrolling down....",
    voice
  })
}


const scrollLeft = async(res,voice) => {
   return res.json({
    success: true,
    action: "SCROLL_LEFT",
    reply: "Scrolling to left side....",
    voice
  })
}


const scrollRight = async(res,voice) => {
   return res.json({
    success: true,
    action: "SCROLL_RIGHT",
    reply: "Scrolling to right side....",
    voice
  })
}




module.exports = {
  openProfile,
  logoutUser,
  goHome,
  scrollUp,
  scrollDown,
  scrollLeft,
  scrollRight
};