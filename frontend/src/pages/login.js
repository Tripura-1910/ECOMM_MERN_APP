import React, { useContext } from 'react'
import loginIcons from '../assets/images/on_boarding_images/kl.gif'
import { FaEye } from "react-icons/fa";
import { useState } from 'react';
import { FaEyeSlash } from "react-icons/fa6";
import { Link, useNavigate } from 'react-router-dom';
import SummaryApi from '../common';
import { toast } from 'react-toastify';
import Context from '../context';

const Login = () => {
    const [showPassword, setShowPassword] = useState(false)
    
    const [data,setData] = useState({
        email: "",
        password: ""
    })
    const navigate = useNavigate()
    const {fetchUserDetails,fetchUserAddToCart,fetchUserOrderCount} = useContext(Context)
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

   

const handleSubmit = async(e) => {
   e.preventDefault()
   setLoading(true)

   const dataResponse = await fetch(SummaryApi.SignIn.url, {
    method: SummaryApi.SignIn.method,
    credentials: 'include',
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
   })

   const dataApi = await dataResponse.json()

   if (dataApi.success) {
      toast.success(dataApi.message)
      navigate(dataApi.redirect)
      fetchUserDetails()
      fetchUserAddToCart()
      fetchUserOrderCount()
   }

   if(!dataApi.success){
      toast.error(dataApi.message)
   }

   setLoading(false)
}


  return (
  <section className="min-h-screen relative overflow-hidden flex items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900">

    {/* Animated Background Blobs */}
    <div className="absolute w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse top-10 left-10"></div>
    <div className="absolute w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse bottom-10 right-10"></div>

    <div className="relative z-10 w-full max-w-md px-6">

      {/* Glass Card */}
      <div className="backdrop-blur-2xl bg-white/10 border border-white/20 shadow-2xl rounded-3xl p-8 transition-all duration-500 hover:shadow-purple-500/20">

        {/* Animated Logo */}
        <div className="w-24 h-24 mx-auto mb-6 animate-bounce">
          <img src={loginIcons} alt="login icon" className="w-full h-full object-contain" />
        </div>

        <h2 className="text-2xl font-semibold text-white text-center mb-6">
          Welcome Back
        </h2>

        <form className="space-y-5" onSubmit={handleSubmit}>

          {/* Email */}
          <div>
            <label className="text-white text-sm">Email</label>
            <div className="mt-1 bg-white/10 border border-white/20 rounded-xl px-4 py-3 focus-within:ring-2 focus-within:ring-purple-400 transition">
              <input
                type="email"
                name="email"
                value={data.email}
                placeholder="Enter your email"
                onChange={handleOnChange}
                required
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
                placeholder="Enter your password"
                onChange={handleOnChange}
                required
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

            <Link
              to="/forgot-password"
              className="text-sm text-purple-300 hover:text-purple-400 block text-right mt-2"
            >
              Forgot password?
            </Link>
          </div>

          {/* Login Button */}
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
      Logging in...
    </>
  ) : (
    "Login"
  )}
</button>

        </form>

        {/* Footer */}
        <p className="text-center text-gray-300 mt-6 text-sm">
          Don’t have an account?{" "}
          <Link
            to="/sign-up"
            className="text-purple-400 hover:text-purple-300 font-medium"
          >
            Sign Up
          </Link>
        </p>

      </div>
    </div>
  </section>
)
}

export default Login