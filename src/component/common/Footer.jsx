import React from "react";
import { MdEmail, MdPhone, MdLocationOn } from "react-icons/md";
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
    return (
        <footer className="bg-[#00B29C]  pt-16 pb-10 px-6 bg-gradient-to-br from-[#00B29C] to-[#0097A7] ">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

                {/* LOGO + ABOUT */}
                <div className="text-white/80">
                    <div className="flex items-center gap-2 mb-4">
                        <img src="/logo.jpg" alt="" className="h-12 w-auto" />
                    </div>

                    <p className="text-sm leading-6 opacity-90">
                        At <span className="text-lg font-semibold">Mobilia</span> , we bring ideas to life through innovative web and app
                        solutions. Our mission is to empower businesses with elegant digital
                        products that drive growth.
                    </p>

                    <div className="flex items-center gap-2 mt-4 text-sm">
                        <span className="w-2 h-2 rounded-full bg-green-300"></span>
                        <span>Available for new projects</span>
                    </div>
                </div>

                {/* COMPANY */}
                <div>
                    <h3 className="text-lg font-semibold  mb-4 pb-2 text-white border-b border-white/50">COMPANY</h3>
                    <ul className="list-disc list-inside space-y-3 text-sm opacity-90">
                        <li className="text-white/80 hover:text-white cursor-pointer transition-all duration-300"> <Link to='/' >Home</Link></li>
                        <li className="text-white/80 hover:text-white cursor-pointer transition-all duration-300"> <Link to='/about' >About Us</Link></li>
                        <li className="text-white/80 hover:text-white cursor-pointer transition-all duration-300">Careers</li>
                        <li className="text-white/80 hover:text-white cursor-pointer transition-all duration-300">Privacy Policy</li>
                    </ul>
                </div>

                {/* SERVICES */}
                <div>
                    <h3 className="text-lg font-semibold  mb-4 pb-2 text-white border-b border-white/50">SERVICES</h3>
                    <ul className="list-disc list-inside space-y-3 text-sm opacity-90">
                        <li className="text-white/80 hover:text-white cursor-pointer transition-all duration-300">Web Development</li>
                        <li className="text-white/80 hover:text-white cursor-pointer transition-all duration-300">Mobile Apps</li>
                        <li className="text-white/80 hover:text-white cursor-pointer transition-all duration-300">UI/UX Design</li>
                        <li className="text-white/80 hover:text-white cursor-pointer transition-all duration-300">Digital Marketing</li>
                    </ul>
                </div>

                {/* CONTACT */}
                <div>
                    <h3 className="text-lg font-semibold mb-4 pb-2 text-white border-b border-white/50">CONTACT</h3>

                    <div className="group flex items-center gap-4 mb-4">
                        <div className="p-3 bg-white/20 rounded-xl text-white/80 group-hover:text-white cursor-pointer">
                            <MdEmail />
                        </div>
                        <span className="text-sm text-white/80 group-hover:text-white cursor-pointer">support@mobilia.com</span>
                    </div>

                    <div className="group flex items-center gap-4 mb-4">
                        <div className="p-3 bg-white/20 rounded-xl text-white/80 grouphover:text-white cursor-pointer">
                            <MdPhone />
                        </div>
                        <span className="text-sm text-white/80 group-hover:text-white cursor-pointer">+1 300 1234567</span>
                    </div>

                    <div className="group flex items-center gap-4">
                        <div className="p-3 bg-white/20 rounded-xl text-white/80 group-hover:text-white cursor-pointer">
                            <MdLocationOn />
                        </div>
                        <span className="text-sm text-white/80 group-hover:text-white cursor-pointer">USA</span>
                    </div>
                </div>

            </div>

            {/* BOTTOM LINE */}
            <div className="mt-12 border-t border-white/30 pt-6 text-center text-sm opacity-80 ">
                {/* LEFT */}
                <p className="text-white/80 text-sm">
                    © 2026 <span className="font-semibold text-white">Mobilia</span>. All Rights Reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
