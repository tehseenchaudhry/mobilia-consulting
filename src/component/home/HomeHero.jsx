import React from 'react';
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";
import { FaShieldAlt, FaArrowRight } from "react-icons/fa";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";

const slides = [
  {
    bg: "/swiper-img1.jpg",
    title: "Achieve 20–40% Savings",
    subtitle: "On Your Indirect Business Expenses",
    desc: "Mobilia Consulting helps enterprises uncover hidden overspending, recover excess costs, and optimize vendor contracts — all with a zero-risk, performance-based model.",
    primaryBtn: "Get Started",
    primaryLink: "/about", 
    secondaryBtn: "Book a Demo",
  },
  {
    bg: "/swiper-img2.jpg",
    title: "No Risk. No Upfront Cost.",
    subtitle: "Only Pay When You Save",
    desc: "Our Zero-Fee Model ensures complete financial alignment — Mobilia earns only when real savings are achieved for your business.",
    primaryBtn: "Discover How",
    primaryLink: "/about", 
    secondaryBtn: "Request Consultation",
  },
  {
    bg: "/swiper-img3.jpg",
    title: "Smarter Vendor Management",
    subtitle: "For CFOs, CEOs & Procurement Leaders",
    desc: "We consolidate, negotiate, and manage your vendor ecosystem — helping you achieve better terms, lower costs, and higher efficiency.",
    primaryBtn: "View Services",
    primaryLink: "/service", 
    secondaryBtn: "See Case Studies",
  },
];

const HomeHero = () => {
  return (
    <section className="relative w-full h-screen text-white overflow-hidden">
      <Swiper
        modules={[Autoplay, EffectFade, Navigation, Pagination]}
        effect="fade"
        speed={1000}
        loop
        autoplay={{ delay: 4000 }}
        pagination={{ clickable: true }}
        navigation={{
          nextEl: ".swiper-button-next-custom",
          prevEl: ".swiper-button-prev-custom",
        }}
        className="w-full h-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div
              className="relative w-full h-screen bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.bg})` }}
            >
              <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />

              <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-6">
                {/* Badge */}
                <div
                  className="inline-flex items-center gap-2 bg-[#00BFA6]/20 text-[#00BFA6] px-5 py-2 mt-8 lg:mt-0 rounded-full mb-8 text-sm font-semibold uppercase tracking-wider border border-[#00BFA6]/30 backdrop-blur-sm"
                  data-aos="fade-down"
                >
                  <FaShieldAlt />
                  <span>Zero Risk Model</span>
                </div>

                {/* Text */}
                <h1
                  className="text-4xl md:text-6xl lg:text-7xl font-semibold mb-4 drop-shadow-lg"
                  data-aos="fade-up"
                  data-aos-delay="100"
                >
                  {slide.title}
                </h1>

                <h2
                  className="text-3xl md:text-4xl font-semibold text-[#00BFA6] mb-6"
                  data-aos="fade-up"
                  data-aos-delay="200"
                >
                  {slide.subtitle}
                </h2>

                <p
                  className="max-w-3xl text-lg md:text-xl text-gray-200 mb-10"
                  data-aos="fade-up"
                  data-aos-delay="300"
                >
                  {slide.desc}
                </p>

                {/* Buttons */}
                <div className="flex flex-col md:flex-row gap-4">
                  {/* Primary Button with Link */}
                  <Link
                    to={slide.primaryLink}
                    className="group bg-[#00BFA6] hover:bg-[#009C8B] lg:px-6 lg:py-3 px-2 py-2 rounded-full font-semibold flex items-center gap-3 transition transform hover:scale-105 shadow-lg shadow-[#00BFA6]/40"
                    data-aos="fade-up"
                    data-aos-delay="400"
                  >
                    {slide.primaryBtn}
                    <FaArrowRight className="group-hover:translate-x-1 transition" />
                  </Link>

                  {/* Secondary Button (optional Link, still button) */}
                  <button
                    className="border-2 border-white hover:bg-white hover:text-gray-900 lg:px-6 lg:py-3 px-2 py-2 rounded-full font-semibold transition-colors  duration-500"
                    data-aos="fade-up"
                    data-aos-delay="500"
                  >
                    {slide.secondaryBtn}
                  </button>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}

        {/* Custom Arrows */}
        <div className="swiper-button-prev-custom absolute top-1/2 left-4 -translate-y-1/2 z-10 p-3 rounded-full bg-black/50 hover:bg-black/70 cursor-pointer">
          <FaArrowRight className="rotate-180 text-xl" />
        </div>

        <div className="swiper-button-next-custom absolute top-1/2 right-4 -translate-y-1/2 z-10 p-3 rounded-full bg-black/50 hover:bg-black/70 cursor-pointer">
          <FaArrowRight className="text-xl" />
        </div>
      </Swiper>
    </section>
  );
};

export default HomeHero;
