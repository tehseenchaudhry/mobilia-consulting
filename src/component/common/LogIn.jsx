import React from 'react'
import { Link } from "react-router-dom";
import { FaGoogle, FaFacebookF } from "react-icons/fa";
import { LuUser } from "react-icons/lu";

const LogIn = () => {
    return (
        <>
            <section className="min-h-screen flex items-center justify-center bg-[#00B29C]/30 px-6 py-25">
                <div className="w-full max-w-lg bg-[#0E1F45]/70 border border-[#ffffff2b] backdrop-blur-sm rounded-2xl shadow-md p-6 md:p-8 py-8 md:py-10">

                    {/* Header */}
                    <div className="flex flex-col items-center justify-center mb-6">
                        <div className="w-20 h-20 flex items-center justify-center rounded-full bg-[#468DE0]">
                            <LuUser className="text-white text-4xl" />
                        </div>
                        <h2 className="text-2xl font-bold text-white mt-3 tracking-wide">Welcome Back</h2>
                        <p className="text-gray-300 text-sm mt-1">Sign in to continue your journey</p>
                    </div>

                    {/* Form */}
                    <form className="flex flex-col gap-5">
                        <div>
                            <label className="block text-white mb-1 text-sm">Email Address</label>
                            <input
                                type="email"
                                required
                                placeholder="you@example.com"
                                className="w-full p-3 bg-[#122a5c]/40 border border-[#ffffff33] text-white placeholder-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#61A5F9] transition-all duration-300"
                            />
                        </div>
                        <div>
                            <label className="block text-white mb-1 text-sm">Password</label>
                            <input
                                type="password"
                                required
                                placeholder="••••••••"
                                className="w-full p-3 bg-[#122a5c]/40 border border-[#ffffff33] text-white placeholder-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#61A5F9] transition-all duration-300"
                            />
                        </div>
                        <div className="flex justify-end">
                            <Link to="/forgot-password" className="text-sm text-[#61A5F9] hover:text-white transition-all">
                                Forgot Password?
                            </Link>
                        </div>
                        <button
                            type="submit"
                            className="w-full py-3 rounded-lg bg-gradient-to-r from-[#468DE0] to-[#61A5F9] text-white font-semibold text-lg hover:scale-[1.02] transition-all duration-300"
                        >
                            Login
                        </button>
                    </form>

                    {/* Divider */}
                    <div className="flex items-center gap-2 mt-6">
                        <div className="flex-1 h-px bg-white/20"></div>
                        <span className="text-gray-400 text-sm">or</span>
                        <div className="flex-1 h-px bg-white/20"></div>
                    </div>

                    {/* Social Login */}
                    <div className="flex justify-center gap-4 mt-6">
                        <button className="w-11 h-11 flex items-center justify-center bg-white rounded-full hover:scale-105 transition-transform duration-300">
                            <FaGoogle className="text-[#DB4437] text-lg" />
                        </button>
                        <button className="w-11 h-11 flex items-center justify-center bg-[#1877F2] rounded-full hover:scale-105 transition-transform duration-300">
                            <FaFacebookF className="text-white text-lg" />
                        </button>
                    </div>

                    {/* Signup Link */}
                    <p className="text-gray-400 text-center text-sm mt-6">
                        Don’t have an account?
                        <Link to="/signup" className="text-[#ffde59] font-semibold hover:text-white transition-all">
                            Sign Up
                        </Link>
                    </p>
                </div>
            </section>
        </>
    )
}

export default LogIn