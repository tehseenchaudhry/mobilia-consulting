import React from 'react'
import { FaMobileAlt, FaCashRegister, FaRecycle, FaCreditCard, FaTshirt, FaPills } from "react-icons/fa";

const categories = [
  { name: "Wireless & Wireline Telecom", icon: <FaMobileAlt size={24} /> },
  { name: "Payroll Processing", icon: <FaCashRegister size={24} /> },
  { name: "Waste Removal & Recycling", icon: <FaRecycle size={24} /> },
  { name: "Merchant Services (Credit Card Fees)", icon: <FaCreditCard size={24} /> },
  { name: "Uniforms & Laundry", icon: <FaTshirt size={24} /> },
  { name: "Medical & Office Supplies", icon: <FaPills size={24} /> },
];

const HomeCategories = () => {
  return (
    <>
      <section className="py-12 bg-gradient-to-b from-white to-blue-50">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2
            className="text-3xl md:text-4xl font-bold text-[#002B5B] mb-12"
            data-aos="fade-up"
          >
            Spend Categories We Optimize
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {categories.map((category, index) => (
              <div
                key={index}
                className="relative p-6 bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-500 border border-gray-100 overflow-hidden group cursor-pointer"
                data-aos="fade-up"
                data-aos-delay={index * 100} // stagger animation
              >
                {/* Hover gradient */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#00BFA6]/20 to-[#002B5B]/10 opacity-0 group-hover:opacity-40 transition-opacity duration-500 rounded-2xl pointer-events-none"></div>

                {/* Content */}
                <div className="relative flex flex-col items-center text-center space-y-4 z-10">
                  <div className="text-[#00BFA6]">{category.icon}</div>
                  <p className="text-gray-800 font-semibold text-lg group-hover:text-[#002B5B] transition-colors duration-300">
                    {category.name}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default HomeCategories
