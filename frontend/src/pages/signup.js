import React from 'react'
import loginIcons from '../assets/images/on_boarding_images/kl.gif'
import { FaEye } from "react-icons/fa";
import { useState } from 'react';
import { FaEyeSlash } from "react-icons/fa6";
import { Link, useNavigate } from 'react-router-dom';
import imageToBase64 from '../helpers/imageTobase64';
import SummaryApi from '../common';
import { toast } from 'react-toastify';




const Signup = () => {
     const [showPassword, setShowPassword] = useState(false)
     const [showConfirmPassword, setShowConfirmPassword] = useState(false)
        const [data,setData] = useState({
            email: "",
            password: "",
            name: "",
            confirmPassword: "",
            profilePic : ""
        })

        const navigate = useNavigate()
        const [loading, setLoading] = useState(false)
    
        const handleOnChange = (e) => {
            const {name,value} = e.target
            setData((preve)=>{
                return {
                    ...preve,
                    [name]: value
                }
            })
        }

        const handleUploadPic = async(e) => {
            const file = e.target.files[0]


            const imagePic = await imageToBase64(file)
          
            setData((preve) => {
                return {
                    ...preve,
                    profilePic: imagePic
                }
            })
        }
    
        const handleSubmit = async(e) => {
   e.preventDefault()
    setLoading(true)


   // ✅ CORRECT CONDITION
   if(data.password !== data.confirmPassword) {
       toast.error("Password and confirm password should be same")
       console.log("Password and confirm password should be same")
       return;                     // STOP HERE
   }

   // ✅ Only call API when passwords MATCH
   const dataResponse = await fetch(SummaryApi.SignUP.url,{
        method: SummaryApi.SignUP.method,
        headers : {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
   })

   const dataApi = await dataResponse.json()

   if(dataApi.success) {
    toast.success(dataApi.message)
    navigate('/login')
   }

   if(dataApi.error) {
    toast.error(dataApi.message)
   }

   setLoading(false)

}

    
 return (
  <section className="min-h-screen relative overflow-hidden flex items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900 p-4">

    {/* Animated Gradient Blobs */}
    <div className="absolute w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply blur-3xl opacity-30 animate-pulse top-10 left-10"></div>
    <div className="absolute w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply blur-3xl opacity-30 animate-pulse bottom-10 right-10"></div>

    <div className="relative z-10 w-full max-w-md px-6">

      {/* Glass Card */}
      <div className="backdrop-blur-2xl bg-white/10 border border-white/20 shadow-2xl rounded-3xl p-8 transition-all duration-500">

        <h2 className="text-2xl font-semibold text-white text-center mb-6">
          Create Account
        </h2>

        {/* Profile Upload */}
        <div className="flex justify-center mb-6">
          <div className="relative group w-28 h-28 rounded-full overflow-hidden border-2 border-white/30 shadow-lg">

            <img
              src={data.profilePic || loginIcons}
              alt="profile"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />

            <label className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white text-xs font-medium cursor-pointer transition">
              Upload
              <input
                type="file"
                className="hidden"
                onChange={handleUploadPic}
              />
            </label>

          </div>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit}>

          {/* Name */}
          <div>
            <label className="text-white text-sm">Name</label>
            <div className="mt-1 bg-white/10 border border-white/20 rounded-xl px-4 py-3 focus-within:ring-2 focus-within:ring-purple-400 transition">
              <input
                type="text"
                name="name"
                value={data.name}
                placeholder="Enter your name"
                required
                onChange={handleOnChange}
                className="w-full bg-transparent outline-none text-white placeholder-gray-300"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="text-white text-sm">Email</label>
            <div className="mt-1 bg-white/10 border border-white/20 rounded-xl px-4 py-3 focus-within:ring-2 focus-within:ring-purple-400 transition">
              <input
                type="email"
                name="email"
                value={data.email}
                placeholder="Enter your email"
                required
                onChange={handleOnChange}
                className="w-full bg-transparent outline-none text-white placeholder-gray-300"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="text-white text-sm">Password</label>
            <div className="mt-1 bg-white/10 border border-white/20 rounded-xl px-4 py-3 flex items-center focus-within:ring-2 focus-within:ring-purple-400 transition">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={data.password}
                placeholder="Enter password"
                required
                onChange={handleOnChange}
                className="w-full bg-transparent outline-none text-white placeholder-gray-300"
              />

              <button
                type="button"
                onClick={() => setShowPassword(prev => !prev)}
                className="text-white text-lg hover:scale-110 transition"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="text-white text-sm">Confirm Password</label>
            <div className="mt-1 bg-white/10 border border-white/20 rounded-xl px-4 py-3 flex items-center focus-within:ring-2 focus-within:ring-purple-400 transition">
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                value={data.confirmPassword}
                placeholder="Confirm password"
                required
                onChange={handleOnChange}
                className="w-full bg-transparent outline-none text-white placeholder-gray-300"
              />

              <button
                type="button"
                onClick={() => setShowConfirmPassword(prev => !prev)}
                className="text-white text-lg hover:scale-110 transition"
              >
                {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          {/* Submit Button */}
                    <button
  type="submit"
  disabled={loading}
  className="w-full py-3 rounded-xl font-semibold text-white
             bg-gradient-to-r from-purple-500 to-pink-500
             hover:from-purple-600 hover:to-pink-600
             transition-all duration-300
             transform hover:scale-105 active:scale-95
             shadow-lg shadow-purple-500/30
             flex items-center justify-center gap-2
             disabled:opacity-70 disabled:cursor-not-allowed"
>
  {loading ? (
    <>
      <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
      Signing up...
    </>
  ) : (
    "Sign Up"
  )}
</button>

        </form>

       
         <p className="text-center text-gray-300 mt-6 text-sm">
          Seller?{" "}
          <Link
            to="/seller-registration"
            className="text-purple-400 hover:text-purple-300 font-medium"
          >
             SignUp
          </Link>
        </p>
        <p className="text-center text-gray-300 mt-6 text-sm">
          Delivery Agent?{" "}
          <Link
            to="/delivery-agent-registration"
            className="text-purple-400 hover:text-purple-300 font-medium"
          >
             SignUp
          </Link>
        </p>
         <p className="text-center text-gray-300 mt-6 text-sm">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-purple-400 hover:text-purple-300 font-medium"
          >
            Login
          </Link>
        </p>

      </div>
    </div>
  </section>
);
}

export default Signup