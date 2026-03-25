import React from 'react'
import { Link } from 'react-router-dom'

const HeroSection = () => {
  return (
       <section
      className="relative h-[400px] flex items-center justify-center overflow-hidden
      px-6 md:px-12 bg-cover bg-no-repeat "
      style={{
        backgroundImage: `url("/service-hero-img.png")`,
        backgroundPosition: "center 20%",
      }}
      data-aos="fade-up"
    >
        <div  className="absolute w-full h-full 
                bg-gradient-to-b 
                from-[#2563EB]/80 
                via-[#93C5FD]/40 
                to-white/20
                flex items-center justify-center"
                data-aos="fade-in"
        >
      


      {/* Content */}
      <div className=" z-10 text-center max-w-4xl pt-10 md:pt-20" data-aos="zoom-in">
        <h1
          className="text-3xl md:text-5xl font-extrabold mb-4
          text-[#0e579c] leading-tight drop-shadow-md "
        >
          Optimize Your Costs with{" "}
          <span className="text-[#06ae98]">Mobilia Consulting</span>
        </h1>

        <p
          className="text-lg md:text-xl text-gray-700
          max-w-2xl mx-auto leading-relaxed"
          data-aos="fade-up"
        >
          We help mid-sized businesses uncover hidden savings in their fixed
          expenses — without changing a single provider.
        </p>

        <div className="mt-8" data-aos="fade-up" data-aos-delay="200">
          <Link 
            to="/contact"
            className="inline-flex items-center gap-3 px-6 py-2.5
            rounded-xl bg-[#00BFA6] text-white font-semibold text-lg
            shadow-md hover:bg-[#009e8f] transition-all duration-300"
          >
            Get Started
          </Link>
        </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
