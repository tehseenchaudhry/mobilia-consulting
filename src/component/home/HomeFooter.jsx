import React from 'react'
import { FiArrowRight } from "react-icons/fi";

const HomeFooter = () => {
  return (
    <>
      <section className="relative py-20 bg-gradient-to-b from-[#002B5B] via-[#004080] to-[#003366] overflow-hidden">
        <div
          className="max-w-7xl mx-auto px-6 relative z-10 text-center space-y-6"
          data-aos="fade-up"
        >
          <div className="inline-block bg-white/10 text-white backdrop-blur-sm px-6 py-2 rounded-full text-sm font-semibold border border-white/20">
            Ready to Transform Your Cost Structure?
          </div>

          <h2 className="text-5xl font-bold mb-4 leading-tight drop-shadow-md text-white">
            Start Your Savings Journey Today
          </h2>

          <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
            Join hundreds of forward-thinking companies that have unlocked millions in savings through our performance-based cost optimization platform.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mt-8">
            <button
              className="bg-white text-[#0A66C2] px-4 py-3 rounded-xl font-semibold text-lg hover:bg-blue-50 transition-all duration-300 transform hover:scale-105 shadow-2xl flex items-center gap-3"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              Begin Free Assessment <FiArrowRight className="transition-transform group-hover:translate-x-2" />
            </button>

            <button
              className="border-2 border-white text-white hover:bg-white hover:text-[#0A66C2] px-5 py-3 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              Speak with an Expert
            </button>
          </div>

          <div className="mt-6 text-blue-100 text-sm md:text-base" data-aos="fade-up" data-aos-delay="300">
            No upfront costs . No long-term contracts . Results guaranteed
          </div>
        </div>
      </section>
    </>
  )
}

export default HomeFooter
