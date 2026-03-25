import React from 'react'
import { HiOutlineUserGroup, HiArrowRight } from "react-icons/hi";

const AboutFoundition = () => {
  return (
    <>
    <section className="relative py-20 px-6">
      <div className="container mx-auto max-w-7xl overflow-hidden  p-5">
        <div className="lg:flex items-center gap-16">

          {/* Text Content */}
          <div className="lg:w-1/2 lg:order-2" data-aos="fade-left" data-aos-delay="100">
            <p className="text-lg font-semibold uppercase tracking-widest text-[#002B5B] " data-aos="fade-up" data-aos-delay="150">
              Our Foundation
            </p>

            <h2 className="text-4xl md:text-5xl font-extrabold text-[#002B5B] mb-3 leading-tight" data-aos="fade-up" data-aos-delay="200">
              Driving <span className="text-[#00BFA6]">Excellence</span>, Building Trust.
            </h2>

            <p className="text-xl leading-relaxed text-gray-600 mb-6" data-aos="fade-up" data-aos-delay="250">
              Founded on the principle of <strong>measurable results</strong>, Mobilia Consulting began with a clear mission: to transform complex operational challenges into strategic advantages. We specialize in streamlining indirect spend, turning hidden costs into significant savings.
            </p>

            <p className="text-xl leading-relaxed text-gray-600 mb-10" data-aos="fade-up" data-aos-delay="300">
              Our approach is <strong>data-driven and deeply personal</strong>. We don't just offer advice; we forge long-term partnerships, operating globally to deliver sustained financial growth and peace of mind for every client.
            </p>

            <button className="flex items-center justify-center px-5 py-3 text-lg font-semibold text-white bg-[#00BFA6] rounded-full shadow-lg shadow-[#007BFF]/50 hover:bg-[#0A3D62] transform hover:scale-[1.03] transition duration-300 ease-in-out group"
                    data-aos="fade-up" data-aos-delay="350">
              Discover Our Impact
              <HiArrowRight className="ml-3 text-xl group-hover:translate-x-1 transition duration-300" />
            </button>
          </div>

          {/* Image Content */}
          <div className="mt-16 lg:mt-0 lg:w-1/2 lg:order-1" data-aos="fade-right" data-aos-delay="100">
            <div className="relative group">
              <img
                alt="Professional team collaborating on strategy"
                className="rounded-3xl xl:rounded-[40px] shadow-2xl w-full object-cover aspect-video md:aspect-square transform group-hover:scale-[1.02] transition-all duration-700 border-4 border-white"
                src="/about-foundation-img.jpg"
              />
              {/* Small Icon Card */}
              <div className="absolute top-4 left-4 p-3 bg-white rounded-xl shadow-xl transform rotate-[-5deg] group-hover:rotate-0 transition duration-500">
                <HiOutlineUserGroup className="text-[#007BFF] text-3xl" />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
    </>
  )
}

export default AboutFoundition
