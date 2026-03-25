import React from 'react'
import { FaHandshake, FaUsers, FaStar } from "react-icons/fa";


const AboutVlueCards = () => {
  const values = [
    {
      title: "Integrity",
      desc: "We value honesty, transparency, and accountability in every engagement.",
      icon: <FaHandshake className="text-[#00A3E8] text-5xl animate-pulse" />,
    },
    {
      title: "Collaboration",
      desc: "We partner closely with our clients to achieve shared, long-term success.",
      icon: <FaUsers className="text-[#00A3E8] text-5xl animate-pulse" />,
    },
    {
      title: "Excellence",
      desc: "We pursue quality, innovation, and continuous improvement in all we do.",
      icon: <FaStar className="text-[#00A3E8] text-5xl animate-pulse" />,
    },
  ];

 
  return (
    <>
      <section
        className="relative container mx-auto px-3 md:px-6 text-center py-12 sm:py-20"
        data-aos="fade-up"
      >
        {/* Heading */}
        <h2
          className="text-4xl md:text-5xl font-extrabold text-[#003E6B] mb-8"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          Our Values
        </h2>
        <p
          className="max-w-3xl mx-auto text-lg md:text-xl text-gray-700 mb-16"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          At <span className="text-[#00A3E8] font-semibold">Mobilia Consulting</span>, our values define who we are and how we deliver results — building trusted relationships through integrity, teamwork, and a relentless pursuit of excellence.
        </p>

        {/* Value Cards */}
        <div className="grid md:grid-cols-3 gap-10">
          {values.map((value, idx) => (
            <div
              key={idx}
              className="relative bg-white/90 backdrop-blur-md p-5 md:p-10 rounded-3xl shadow-lg hover:shadow-[0_10px_40px_rgba(0,163,232,0.25)]  hover:-translate-y-2  transform transition-all duration-500"
              data-aos="fade-up"
              data-aos-delay={300 + idx * 100} // staggered cards
            >
              <div className="flex justify-center mb-6">
                <div className="p-6 bg-[#00A3E8]/10 rounded-full shadow-md">
                  {value.icon}
                </div>
              </div>
              <h3 className="text-2xl font-bold text-[#003E6B] mb-3">{value.title}</h3>
              <p className="text-gray-700 leading-relaxed">{value.desc}</p>
              <div className="mt-6 w-16 h-1 bg-[#00A3E8] mx-auto rounded-full"></div>
            </div>
          ))}
        </div>

       
      </section>
    </>
  )
}

export default AboutVlueCards;
