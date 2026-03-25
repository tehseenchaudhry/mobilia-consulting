import React, { useContext, useState } from 'react'
import { FaUserPlus, FaGoogle, FaFacebookF } from "react-icons/fa";

const SignUp = () => {  
  return (
    <>
    <section className="relative min-h-screen flex items-center justify-center bg-[#00B29C]/30 px-6 py-16 overflow-hidden">
  
  {/* Background blobs */}
  <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-[#468DE0]/20 blur-[160px] rounded-full"></div>
  <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-[#61A5F9]/20 blur-[140px] rounded-full"></div>

  {/* Card */}
  <div className="w-full max-w-lg bg-[#0E1F45]/70 border border-white/20 backdrop-blur-sm rounded-3xl shadow-md p-8 md:p-10 mt-10 z-10">

    {/* Header */}
    <div className="flex flex-col items-center mb-6">
      <div className="w-20 h-20 flex items-center justify-center rounded-full bg-linear-to-r from-[#468DE0] to-[#61A5F9] shadow-[0_0_25px_rgba(70,141,224,0.5)]">
        <FaUserPlus className="text-white text-4xl" />
      </div>
      <h2 className="text-2xl font-bold text-white mt-3">Create Account</h2>
      <p className="text-gray-300 text-sm mt-1 text-center">
        Join us today and start your journey!
      </p>
    </div>

    {/* Form */}
     <form  className="flex flex-col gap-5">

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              // onChange={handleChange}
              className="w-full p-3 bg-[#122a5c]/40 border border-white/30 text-white rounded-lg"
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              // onChange={handleChange}
              className="w-full p-3 bg-[#122a5c]/40 border border-white/30 text-white rounded-lg"
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              // onChange={handleChange}
              className="w-full p-3 bg-[#122a5c]/40 border border-white/30 text-white rounded-lg"
            />

            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              // onChange={handleChange}
              className="w-full p-3 bg-[#122a5c]/40 border border-white/30 text-white rounded-lg"
            />

            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-linear-to-r from-[#468DE0] to-[#61A5F9] text-white font-semibold"
            >
              Sign Up
            </button>
          </form>

    {/* Divider */}
    <div className="flex items-center gap-2 mt-6">
      <div className="flex-1 h-px bg-white/20"></div>
      <span className="text-gray-400 text-sm">or</span>
      <div className="flex-1 h-px bg-white/20"></div>
    </div>

    {/* Social login */}
    <div className="flex justify-center gap-4 mt-6">
      <button className="w-11 h-11 flex items-center justify-center bg-white rounded-full hover:scale-110 transition">
        <FaGoogle className="text-red-500" />
      </button>

      <button className="w-11 h-11 flex items-center justify-center bg-[#1877F2] rounded-full hover:scale-110 transition">
        <FaFacebookF className="text-white" />
      </button>
    </div>

    {/* Footer */}
    <p className="text-gray-400 text-center text-sm mt-6">
      Already have an account?{" "}
      <a href="/login" className="text-[#ffde59] font-semibold hover:text-white">
        Login
      </a>
    </p>

  </div>
</section>

    </>
  )
}

export default SignUp