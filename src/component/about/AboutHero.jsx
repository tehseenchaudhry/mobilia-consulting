// import React from 'react'

// const AboutHero = () => {
//   return (
//     <div className="relative flex items-center justify-center text-center h-[90vh] overflow-hidden bg-[#00BFA6]">
//       {/* Background image for md+ */}
//       <div
//         className=" md:flex absolute inset-0 bg-cover bg-center"
//         style={{
//           backgroundImage:
//             'url("/about-hero-img.jpg")',
//         }}
//       ></div>

//       {/* Gradient overlay with clip-path */}
//       <div
//         className="absolute inset-0 bg-gradient-to-b from-[#00BFA6]/50 via-[#00BFA6]/50 to-[#00BFA6]/50"
//       ></div>

//       {/* Content */}
//       <div className="relative z-10 container mx-auto px-3 md:px-6 flex flex-col items-center justify-center text-white">
//         <h1
//           className="text-4xl md:text-7xl font-extrabold mb-3 md:mb-6 leading-tight tracking-tight"
//           data-aos="fade-up"
//           data-aos-delay="100"
//         >
//           Mobilia Consulting
//         </h1>
//         <p
//           className="text-lg md:text-2xl max-w-3xl mx-auto text-gray-100 font-light"
//           data-aos="fade-up"
//           data-aos-delay="200"
//         >
//           Empowering organizations with actionable insights and measurable savings
//           for sustainable business growth.
//         </p>

//         {/* Blue line */}
//         <div
//           className="mt-8 w-28 h-1 bg-[#00A3E8] rounded-full shadow-lg"
//           data-aos="fade-up"
//           data-aos-delay="300"
//         ></div>

//         {/* Button */}
//         <div className="mt-10 md:mt-20 relative z-20" data-aos="fade-up" data-aos-delay="400">
//           <button className="px-8 py-3 bg-[#00BFA6] hover:bg-[#0090D0] transition-all duration-300 text-white font-semibold rounded-full shadow-md hover:shadow-2xl">
//             Learn More
//           </button>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default AboutHero


import React from "react";

const HeroSection = () => {
  return (
    <section className="relative flex items-center justify-center text-center h-[90vh] overflow-hidden bg-[#00BFA6]">
      {/* Background image for md+ screens */}
      <div
        className="hidden md:flex absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('/about-hero-img.jpg')",
        }}
      ></div>

      {/* Overlay with clip-path */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#00BFA6]/50 via-[#00BFA6]/50 to-[#00BFA6]/50"
        style={{ clipPath: "polygon(0px 0px, 100% 0px, 100% 75%, 0px 100%)" }}
      ></div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-3 md:px-6 flex flex-col items-center justify-center text-white">
        <h1
          data-aos="fade-up"
          data-aos-delay="200"
          className="text-5xl md:text-7xl font-extrabold mb-3 md:mb-6 leading-tight tracking-tight"
        >
          Mobilia Consulting
        </h1>
        <p
          data-aos="fade-up"
          data-aos-delay="400"
          className="text-lg md:text-2xl max-w-3xl mx-auto text-gray-100 font-light"
        >
          Empowering organizations with actionable insights and measurable
          savings for sustainable business growth.
        </p>

        {/* Small line */}
        <div
          data-aos="zoom-in"
          data-aos-delay="600"
          className="mt-8 w-28 h-1 bg-[#00A3E8] rounded-full shadow-lg"
        ></div>

        {/* Button */}
        <div
          data-aos="fade-up"
          data-aos-delay="800"
          className="mt-10 md:mt-20 relative z-20"
        >
          <button className="px-8 py-3 bg-[#00BFA6] hover:bg-[#0090D0] transition-all duration-300 text-white font-semibold rounded-full shadow-md hover:shadow-2xl">
            Learn More
          </button>
        </div>
      </div>

     

      {/* Bottom curved SVG */}
      <svg
        className="absolute bottom-[-1px] left-0 w-full z-0"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 320"
      >
        <path
          fill="#ffffff"
          fillOpacity="1"
          d="M0,256L80,234.7C160,213,320,171,480,149.3C640,128,800,128,960,144C1120,160,1280,192,1360,208L1440,224L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z"
        ></path>
      </svg>
    </section>
  );
};

export default HeroSection;
