import React from 'react'
import { HiArrowNarrowRight } from "react-icons/hi";
import { Link } from "react-router-dom";

const ContactHero = () => {
  return (
    <>
      <section
        className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 py-24 bg-gradient-to-b from-[#468DE0] via-[#468DE1] to-[#2b6cb0] overflow-hidden"
      >

        {/* Heading */}
        <h1
          className="text-3xl md:text-6xl font-extrabold text-white leading-tight drop-shadow-md space-y-3"
          data-aos="zoom-in"
          data-aos-delay="100"
        >
          <div>
            Let’s <span className="text-[#00B29C]">Connect</span>
          </div>
          <div>
            &amp; Build Something <span className="text-white">Extraordinary</span>
          </div>
        </h1>

        {/* Paragraph */}
        <p
          className="text-gray-100 mt-5 max-w-2xl text-lg leading-relaxed"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          I’m always open to discussing new projects, creative ideas, or opportunities to be part of your vision. Let’s make your ideas a reality together!
        </p>

        {/* Contact Button */}
        <div
          className="mt-8"
          data-aos="fade-up"
          data-aos-delay="300"
        > 
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-[#00B29C] to-[#027c6e] text-white font-semibold text-lg shadow-lg hover:scale-105 hover:shadow-[0_0_25px_rgba(255,222,89,0.5)] transition-all duration-300"
          >
            Contact Me <HiArrowNarrowRight className="text-xl" />
          </Link>
        </div>

      </section>
    </>
  )
}

export default ContactHero
