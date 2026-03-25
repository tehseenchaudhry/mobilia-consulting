import React from "react";
import { HiArrowNarrowRight } from "react-icons/hi";
import { Link } from "react-router-dom";

const ServiceFoote = () => {
  return (
    <section
      className="relative bg-gradient-to-br from-[#003E6B] via-[#005B96] to-[#00A3E8]
                 text-white py-12 md:py-24 text-center overflow-hidden"
      id="cta"
    >

      {/* Content */}
      <div className="relative z-10 container mx-auto px-3 md:px-6">
        <h2
          className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight drop-shadow"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          Ready to Uncover Your Savings Potential?
        </h2>

        <p
          className="text-lg md:text-xl mb-10 text-white/90 max-w-2xl mx-auto"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          Let’s discuss how{" "}
          <span className="text-[#00A3E8] font-bold">Mobilia Consulting</span>{" "}
          can deliver measurable impact for your business.
        </p>

         <Link 
                  to="/contact"
          className="inline-flex items-center gap-3 px-8 py-4 rounded-full
                     bg-gradient-to-r from-[#00A3E8] to-[#003E6B]
                     text-white text-lg font-semibold shadow-lg
                     hover:scale-105 hover:brightness-110
                     transition-all duration-300
                     focus:ring-2 focus:ring-[#00A3E8] focus:outline-none"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          Book a Free Consultation <HiArrowNarrowRight className="text-xl" />
        </Link>
      </div>
    </section>
  );
};

export default ServiceFoote;
