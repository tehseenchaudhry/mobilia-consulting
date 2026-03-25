import React from 'react'
import { FiSearch } from "react-icons/fi"; // Replace with actual icons you like
import { AiOutlineSetting } from "react-icons/ai";
import { BsGraphUp } from "react-icons/bs";

const processSteps = [
  {
    number: "01",
    icon: <FiSearch size={24} />,
    title: "Comprehensive Assessment",
    desc: "We conduct a thorough analysis of your current vendor contracts and spending patterns to identify optimization opportunities.",
    points: ["Contract Review", "Spend Analysis", "Benchmarking"],
  },
  {
    number: "02",
    icon: <AiOutlineSetting size={24} />,
    title: "Strategic Implementation",
    desc: "Our experts develop and execute customized optimization strategies, leveraging our industry relationships and negotiation expertise.",
    points: ["Vendor Negotiation", "Process Optimization", "Contract Restructuring"],
  },
  {
    number: "03",
    icon: <BsGraphUp size={24} />,
    title: "Sustainable Savings",
    desc: "We ensure ongoing value through continuous monitoring, performance tracking, and regular optimization reviews.",
    points: ["Performance Monitoring", "Regular Audits", "Continuous Improvement"],
  },
];

const HomeProcess = () => {
  return (
    <>
      <section className="py-12 bg-gray-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <div className="text-center mb-16" data-aos="fade-up">
            <div className="inline-block bg-[#00BFA6]/10 text-[#00BFA6] px-5 py-2 rounded-full text-sm font-semibold mb-4">
              Our Process
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-[#002B5B] mb-4 leading-tight">
              A Structured Approach to Cost Excellence
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our proven methodology ensures comprehensive analysis, strategic implementation, and sustainable results.
            </p>
          </div>

          {/* Timeline line */}
          <div className="relative">
            <div className="hidden lg:block absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-[#00BFA6] to-[#002B5B] z-0"></div>

            {/* Steps */}
            <div className="grid lg:grid-cols-3 gap-8 lg:gap-12 relative z-10">
              {processSteps.map((step, index) => (
                <div key={index} className="relative group" data-aos="fade-up" data-aos-delay={index * 150}>
                  <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 group-hover:border-[#00BFA6]/20 overflow-hidden relative">
                    {/* Step number */}
                    <div className="absolute -top-4 -right-4 text-8xl font-bold text-gray-100/30 z-0 select-none">
                      {step.number}
                    </div>

                    {/* Content */}
                    <div className="relative z-10">
                      <div className="w-16 h-16 bg-gradient-to-br from-[#00BFA6] to-[#002B5B] rounded-2xl flex items-center justify-center text-white text-2xl mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                        {step.icon}
                      </div>
                      <h3 className="text-2xl font-bold text-[#002B5B] mb-4">{step.title}</h3>
                      <p className="text-gray-600 leading-relaxed mb-6">{step.desc}</p>

                      <ul className="space-y-2">
                        {step.points.map((point, i) => (
                          <li key={i} className="flex items-center gap-3 text-gray-700">
                            <div className="w-2 h-2 bg-[#00BFA6] rounded-full"></div>
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Shine effect */}
                    <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-3xl">
                      <div className="absolute top-0 left-[-75%] w-[50%] h-full bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-[-20deg] opacity-0 group-hover:opacity-100 group-hover:animate-shine"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default HomeProcess
