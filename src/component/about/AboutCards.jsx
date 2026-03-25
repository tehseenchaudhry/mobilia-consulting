import React from 'react'
import { FaSearchDollar, FaLightbulb, FaCheckCircle } from "react-icons/fa";

const methodologyCards = [
  {
    title: "Deep-Dive Analysis",
    desc: "A thorough, data-driven audit of current spending, technology stack, and vendor contracts to identify every saving opportunity.",
    icon: <FaSearchDollar className="text-white text-3xl" />,
  },
  {
    title: "Strategic Optimization",
    desc: "Leveraging expert benchmarks to negotiate contracts, streamline processes, and implement best-practice solutions for immediate impact.",
    icon: <FaLightbulb className="text-white text-3xl" />,
  },
  {
    title: "Sustainable Governance",
    desc: "Implementing continuous monitoring and governance models that ensure long-term, self-sustaining financial efficiency and predictability.",
    icon: <FaCheckCircle className="text-white text-3xl" />,
  },
];

const AboutCards = () => {
 

  return (
    <>
      <section
        className="bg-gray-50 py-10 sm:py-20 text-gray-800 font-sans"
        data-aos="fade-up"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Heading */}
          <div
            className="flex flex-col items-center mb-12"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            <h2 className="text-4xl font-extrabold text-blue-900 tracking-tight sm:text-5xl">
              Our Proven Methodology
            </h2>
            <div className="w-20 h-1 bg-teal-600 mt-3 rounded-full"></div>
          </div>

          {/* Description */}
          <p
            className="max-w-4xl mx-auto text-xl leading-relaxed text-gray-600 mb-16"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            We blend human expertise with predictive analytics, ensuring our methodology delivers{" "}
            <strong>transparent, rapid, and measurable outcomes</strong> that redefine your financial efficiency.
          </p>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 mt-10">
            {methodologyCards.map((card, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl p-4 md:p-8 shadow-xl border-t-4 border-teal-500 transform transition-all duration-300  hover:scale-[1.02] hover:shadow-2xl cursor-pointer"
                data-aos="fade-up"
                data-aos-delay={300 + idx * 100} // staggered animation
              >
                <div className="flex justify-center mb-6">
                  <div className="p-4 bg-teal-500 rounded-full inline-block shadow-lg">
                    {card.icon}
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-blue-900 mb-3">{card.title}</h3>
                <p className="text-base text-gray-700 leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>

          {/* Button */}
          <div className="mt-16" data-aos="fade-up" data-aos-delay="600">
            <button className="inline-flex items-center justify-center px-5 py-2 border border-transparent text-lg font-medium rounded-full shadow-lg text-white bg-[#00BFA6] hover:bg-[#002B5B] focus:outline-none transition duration-300 transform hover:-translate-y-1 active:scale-95">
              Start Your Savings
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

export default AboutCards;
