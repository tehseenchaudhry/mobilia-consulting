import React, { useEffect, useState } from 'react';
import { FaDollarSign, FaUsers, FaChartLine, FaTrophy } from "react-icons/fa";

// Stats data
const stats = [
  {
    icon: <FaChartLine />,
    value: "40%",
    title: "Average Savings",
    subtitle: "on indirect expenses",
  },
  {
    icon: <FaDollarSign />,
    value: "$100M+",
    title: "Client Savings",
    subtitle: "delivered to date",
  },
  {
    icon: <FaUsers />,
    value: "98%",
    title: "Client Retention",
    subtitle: "year over year",
  },
  {
    icon: <FaTrophy />,
    value: "100%",
    title: "Performance-Based",
    subtitle: "no savings, no fee",
  },
];

// CountUp component
const CountUp = ({ end, duration = 2000, suffix = "" }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = end / (duration / 50); // update every 50ms
    const counter = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(counter);
      } else {
        setCount(Math.floor(start));
      }
    }, 50);

    return () => clearInterval(counter);
  }, [end, duration]);

  return <>{count}{suffix}</>;
};

// HomeResult Component
const HomeResult = () => {
  return (
    <section className="relative py-12 bg-gradient-to-b from-white via-gray-50 to-gray-100 overflow-hidden">
      {/* Background glows */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,#00BFA6_0%,transparent_60%)] opacity-10 "></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,#002B5B_0%,transparent_70%)] opacity-10"></div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16" data-aos="fade-up">
          <p className="text-[#00BFA6] font-semibold uppercase tracking-widest mb-3">
            Results That Speak
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-4">
            Proven Results, Guaranteed Performance
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Our performance-based approach drives measurable savings for top
            enterprises across industries.
          </p>
          <div className="mt-6 w-24 h-1 mx-auto bg-gradient-to-r from-[#00BFA6] to-[#00a38f] rounded-full"></div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {stats.map((stat, index) => {
            const countEnd = parseInt(stat.value.replace(/\D/g, ""));
            const suffix = stat.value.replace(/\d/g, "");

            return (
              <div
                key={index}
                className="relative group bg-white/70 backdrop-blur-xl rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.05)] border-b-4 border-transparent hover:shadow-[0_10px_40px_rgba(0,191,166,0.25)] transition-all duration-500 p-10 text-center overflow-hidden group-hover:border-b-4 hover:border-[#00BFA6] "
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
             

                {/* Icon */}
                <div className="relative z-10 flex justify-center mb-6">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center bg-gradient-to-br from-[#00BFA6] to-[#009C8B] text-white text-3xl shadow-lg shadow-[#00BFA6]/30 transform group-hover:scale-110 transition-transform duration-500 ">
                    {stat.icon}
                  </div>
                </div>

                {/* Count */}
                <div className="relative z-10 text-4xl lg:text-5xl font-bold text-gray-900 mb-2 tracking-tight">
                  <CountUp end={countEnd} suffix={suffix} />
                </div>

                {/* Title & subtitle */}
                <div className="relative z-10 text-lg font-semibold text-gray-800 mb-1">
                  {stat.title}
                </div>
                <div className="relative z-10 text-gray-600 text-sm">{stat.subtitle}</div>

                {/* Bottom hover bar */}
                {/* <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-[#00BFA6] to-[#00a38f] opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full "></div> */}
              </div>
            );
          })}
        </div>
      </div>

   
    </section>
  );
};

export default HomeResult;
