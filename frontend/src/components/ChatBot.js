import React, { useState, useRef, useEffect } from "react";
import { FaRobot, FaTimes, FaPaperPlane, FaMicrophone } from "react-icons/fa";
import SummaryApi from "../common";
import { useNavigate, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { setUserDetails } from "../store/userSlice";

const AIChatbot = () => {

  const navigate = useNavigate()
  const location = useLocation()
  const dispatch = useDispatch()

  const [open,setOpen] = useState(false)

  const [messages,setMessages] = useState([
    {
      role:"assistant",
      text:"Hello 👋 I'm your AI shopping assistant. How can I help you today?"
    }
  ])

  const [input,setInput] = useState("")
  const [loading,setLoading] = useState(false)
  const [listening,setListening] = useState(false)
  const [speaking,setSpeaking] = useState(false)

  const chatEndRef = useRef(null)
  const recognitionRef = useRef(null)

  const cleanVoiceText = (text) => {
    return text
      .replace(/[*_#`~>/\\]/g,"")
      .replace(/\s+/g," ")
      .trim()
  }

  const speakReply = (text) => {

    if(!window.speechSynthesis) return

    const speech = new SpeechSynthesisUtterance(cleanVoiceText(text))

    speech.lang = "en-IN"
    speech.rate = 1
    speech.pitch = 1

    speech.onstart = () => setSpeaking(true)
    speech.onend = () => setSpeaking(false)

    window.speechSynthesis.cancel()
    window.speechSynthesis.speak(speech)
  }

  useEffect(()=>{
    if(!open){

      if(window.speechSynthesis){
        window.speechSynthesis.cancel()
      }

      if(recognitionRef.current){
        try{ recognitionRef.current.stop() }catch{}
      }

      setListening(false)
      setSpeaking(false)
    }
  },[open])

  useEffect(()=>{
    chatEndRef.current?.scrollIntoView({ behavior:"smooth" })
  },[messages,loading])

  useEffect(()=>{

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition

    if(!SpeechRecognition) return

    const recognition = new SpeechRecognition()

    recognition.continuous = false
    recognition.interimResults = false
    recognition.lang = "en-IN"

    recognition.onstart = () => setListening(true)

    recognition.onresult = (event) => {

      const transcript = event.results[0][0].transcript
      setInput(transcript)

      setTimeout(()=>{
        sendVoiceMessage(transcript)
      },400)
    }

    recognition.onerror = (event) => {

      if(event.error === "no-speech"){
        toast.info("🎤 I couldn't hear anything.")
      }

      if(event.error === "not-allowed"){
        toast.error("Microphone permission denied.")
      }

      if(event.error === "audio-capture"){
        toast.error("No microphone detected.")
      }

      setListening(false)
    }

    recognition.onend = () => setListening(false)

    recognitionRef.current = recognition

  },[])

  const startListening = () => {

    if(!recognitionRef.current){
      toast.error("Voice not supported")
      return
    }

    try{
      listening
        ? recognitionRef.current.stop()
        : recognitionRef.current.start()
    }catch(err){
      console.log(err)
    }
  }

  /* ACTION HANDLER */

  const handleAction = async(data) => {

    if(!data.action) return

    if(data.action === "OPEN_CART"){
      navigate("/user-cart")
    }

    if(data.action === "LOGOUT"){

      const confirmLogout = window.confirm("Do you want to logout?")
      if(!confirmLogout) return

      try{

        const response = await fetch(SummaryApi.logout_user.url,{
          method: SummaryApi.logout_user.method,
          credentials:"include"
        })

        const result = await response.json()

        if(result.success){
          toast.success(result.message)
          dispatch(setUserDetails(null))
          navigate("/")
        }

        if(result.error){
          toast.error(result.message)
        }

      }catch(err){
        toast.error("Logout failed")
      }
    }

    if(data.action === "OPEN_CATEGORY"){
      navigate(`/product-category?categoryName=${data.category}`)
    }

    if(data.action === "OPEN_PROFILE"){
      navigate("/user-profile")
    }

   

    if(data.action === "OPEN_ORDERS"){
      navigate("/user-orders")
    }

    if(data.action === "OPEN_HOME"){
      navigate("/")
    }

 





   


    if(data.action === "CLEAR_CHAT"){
      setMessages([
        {
          role:"assistant",
          text:"Hello 👋 I'm your AI shopping assistant. How can I help you today?"
        }
      ])
    }
  }

  const sendVoiceMessage = async (voiceText) => {

    const userMessage = {role:"user",text:voiceText}
    setMessages(prev => [...prev,userMessage])

    setLoading(true)

    try{

      const response = await fetch(SummaryApi.aiChatBot.url,{
        method:SummaryApi.aiChatBot.method,
        headers:{ "Content-Type":"application/json" },
        credentials:"include",
        body:JSON.stringify({
          message: voiceText,
          voice: true
        })
      })

      const data = await response.json()

      if(data.success){

        setMessages(prev => [
          ...prev,
          {
            role:"assistant",
            text:data.reply,
            products:data.products || null
          }
        ])

        if(data.voice){
          speakReply(data.reply)
        }

        handleAction(data)
      }

    }catch{

      setMessages(prev => [
        ...prev,
        {
          role:"assistant",
          text:"⚠️ AI server error."
        }
      ])

    }finally{
      setLoading(false)
    }
  }

  const sendMessage = async () => {

    if(!input.trim()) return

    const userMessage = {role:"user",text:input}
    setMessages(prev => [...prev,userMessage])

    const currentMessage = input
    setInput("")
    setLoading(true)

    try{

      const response = await fetch(SummaryApi.aiChatBot.url,{
        method:SummaryApi.aiChatBot.method,
        headers:{ "Content-Type":"application/json" },
        credentials:"include",
        body:JSON.stringify({
          message: currentMessage,
          voice: false
        })
      })

      const data = await response.json()

      if(data.success){

        setMessages(prev => [
          ...prev,
          {
            role:"assistant",
            text:data.reply,
            products:data.products || null
          }
        ])

        handleAction(data)
      }

    }catch{

      setMessages(prev => [
        ...prev,
        {
          role:"assistant",
          text:"⚠️ AI server error."
        }
      ])

    }finally{
      setLoading(false)
    }
  }

  useEffect(()=>{
    window.scrollTo({ top:0, behavior:"smooth" })
  },[location.search])

  const Waveform = () => (
    <div className="flex items-end gap-[3px] h-6">
      {Array.from({length:12}).map((_,i)=>(
        <div
          key={i}
          className="w-[3px] bg-blue-500 rounded-full animate-wave"
          style={{
            height:`${Math.random()*20+6}px`,
            animationDelay:`${i*0.08}s`
          }}
        />
      ))}
    </div>
  )

  return (
    <div className="z-[9999]">

      <button
        onClick={()=>setOpen(!open)}
        className="fixed bottom-6 right-6 w-16 h-16 rounded-full
        bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600
        shadow-[0_0_30px_rgba(99,102,241,0.7)]
        flex items-center justify-center text-white
        hover:scale-110 transition-all duration-300"
      >
        {open ? <FaTimes size={20}/> : <FaRobot size={22}/>}
      </button>

      {/* CHAT WINDOW */}

      {open && (
        <div className="fixed bottom-24 right-6 w-[380px] h-[540px]
        bg-white/70 backdrop-blur-2xl border border-white/30
        shadow-[0_10px_40px_rgba(0,0,0,0.25)]
        rounded-3xl flex flex-col overflow-hidden">

          <div className="bg-gradient-to-r from-blue-600 to-indigo-600
          text-white p-4 flex items-center justify-between">

            <div className="flex items-center gap-3">

              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <FaRobot/>
              </div>

              <div>
                <p className="font-semibold text-sm">AI Assistant</p>

                <div className="flex items-center gap-2 text-xs opacity-90">
                  {listening && <Waveform/>}
                  {speaking && <Waveform/>}
                  {!listening && !speaking && "Online"}
                </div>

              </div>

            </div>

          </div>

          <div className="flex-1 p-4 overflow-y-auto space-y-4">

            {messages.map((msg,i)=>(
              <div key={i} className={`flex ${msg.role==="user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[75%] px-4 py-3 rounded-2xl text-sm shadow-md
                ${msg.role==="user"
                  ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white"
                  : "bg-white border text-gray-700"
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex gap-2 items-center text-gray-500 text-sm">
                <Waveform/>
                AI thinking...
              </div>
            )}

            <div ref={chatEndRef}></div>

          </div>

          <div className="p-3 border-t bg-white/70 backdrop-blur-xl">

            <div className="flex items-center gap-2">

              <input
                type="text"
                value={input}
                onChange={(e)=>setInput(e.target.value)}
                onKeyDown={(e)=> e.key==="Enter" && sendMessage()}
                placeholder="Ask anything..."
                className="flex-1 px-4 py-2 rounded-full border
                focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              />

              <button
                onClick={startListening}
                className={`w-10 h-10 rounded-full flex items-center justify-center text-white
                ${listening ? "bg-red-500 animate-pulse" : "bg-green-600"}`}
              >
                <FaMicrophone size={14}/>
              </button>

              <button
                onClick={sendMessage}
                className="w-10 h-10 rounded-full flex items-center justify-center
                bg-blue-600 text-white"
              >
                <FaPaperPlane size={14}/>
              </button>

            </div>

          </div>

        </div>
      )}

      <style>{`
      @keyframes wave {
        0%,100%{transform:scaleY(0.4)}
        50%{transform:scaleY(1.2)}
      }
      .animate-wave{
        animation:wave 1s infinite ease-in-out;
      }
      `}</style>

    </div>
  )
}

export default AIChatbot 