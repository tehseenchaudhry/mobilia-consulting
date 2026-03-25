import React from 'react'
import { HiMail, HiPhone, HiLocationMarker } from "react-icons/hi";

const Emailjs = () => {
  return (
    <>
      <section
        className="min-h-screen flex flex-col items-center justify-center px-6 pt-16 pb-16 bg-gradient-to-b from-[#468DE0] via-[#468DE1] to-[#2b6cb0] relative overflow-hidden"
        data-aos="fade-up"
      >
        {/* Decorative Blur Circles */}
        <div
          className="absolute top-20 left-16 w-[400px] h-[400px] bg-[#468DE0] opacity-25 blur-[150px] rounded-full"
          data-aos="fade-right"
        ></div>
        <div
          className="absolute bottom-10 right-20 w-[300px] h-[300px] bg-[#1E3F73] opacity-30 blur-[120px] rounded-full"
          data-aos="fade-left"
        ></div>

        {/* Heading */}
        <div className="text-center mb-12 z-10" data-aos="zoom-in">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white">
            Let’s <span className="text-[#00B29C]">Talk</span> About Your{" "}
            <span className="text-white">Next Project</span>
          </h2>
          <p className="text-gray-300 mt-4 max-w-2xl mx-auto">
            Have a question, proposal, or project idea? I’m here to collaborate
            and turn your ideas into reality.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-10 w-full max-w-6xl z-10">
          {/* Contact Info */}
          <div className="flex-1 flex flex-col space-y-6" data-aos="fade-right">
            {/* Email */}
            <div className="flex items-center gap-4 bg-[#00B29C]/60 border border-[#ffffff22] shadow-[0_0_20px_rgba(70,141,224,0.2)] rounded-2xl p-5 hover:shadow-[0_0_25px_rgba(70,141,224,0.6)] transition-all duration-300 backdrop-blur-sm">
              <div className="p-3 bg-gradient-to-r from-[#468DE0] to-[#61A5F9] rounded-full text-white shadow-lg">
                <HiMail className="text-xl" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">Email</h3>
                <p className="text-gray-300">example@email.com</p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-center gap-4 bg-[#00B29C]/60 border border-[#ffffff22] shadow-[0_0_20px_rgba(70,141,224,0.2)] rounded-2xl p-5 hover:shadow-[0_0_25px_rgba(70,141,224,0.6)] transition-all duration-300 backdrop-blur-sm">
              <div className="p-3 bg-gradient-to-r from-[#468DE0] to-[#61A5F9] rounded-full text-white shadow-lg">
                <HiPhone className="text-xl" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">Phone</h3>
                <p className="text-gray-300">+00 123 4567890</p>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-center gap-4 bg-[#00B29C]/60 border border-[#ffffff22] shadow-[0_0_20px_rgba(70,141,224,0.2)] rounded-2xl p-5 hover:shadow-[0_0_25px_rgba(70,141,224,0.6)] transition-all duration-300 backdrop-blur-sm">
              <div className="p-3 bg-gradient-to-r from-[#468DE0] to-[#61A5F9] rounded-full text-white shadow-lg">
                <HiLocationMarker className="text-xl" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">Location</h3>
                <p className="text-gray-300">Lahore, Pakistan</p>
              </div>
            </div>

            {/* Google Map */}
            <div
              className="rounded-2xl overflow-hidden border border-[#ffffff22] shadow-lg transition-all duration-300 mt-2 w-full h-[180px] bg-[#10234D]/60"
              data-aos="fade-up"
            >
              <iframe
                title="Google Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d111256.59449689122!2d71.60760936384197!3d29.37706456677286!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x393b90c46c611ad5%3A0xfcdf0da8e103f862!2sBahawalpur%2C%20Pakistan!5e0!3m2!1sen!2s!4v1767308260925!5m2!1sen!2s"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          {/* Contact Form */}
          <form
            className="flex-1 bg-[#00B29C]/60 border border-[#ffffff22] rounded-3xl shadow-lg p-8 md:p-10 backdrop-blur-md"
            data-aos="fade-left"
          >
            <h3 className="text-2xl font-bold text-white mb-6">
              Send Me a Message
            </h3>

            <div className="flex flex-col gap-4">
              <div className="flex gap-2">
                <input type="text" name="name" placeholder="Your Name" className="w-full p-3 bg-[#122a5c]/40 border border-[#ffffff33] text-white placeholder-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#61A5F9] transition-all duration-300" required />
                <input type="text" name="phone" placeholder="Your Phone Number" className="w-full p-3 bg-[#122a5c]/40 border border-[#ffffff33] text-white placeholder-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#61A5F9] transition-all duration-300" />
              </div>

              <input type="email" name="email" placeholder="Your Email" className="w-full p-3 bg-[#122a5c]/40 border border-[#ffffff33] text-white placeholder-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#61A5F9] transition-all duration-300" required />

              <input type="text" name="company" placeholder="Your Company" className="w-full p-3 bg-[#122a5c]/40 border border-[#ffffff33] text-white placeholder-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#61A5F9] transition-all duration-300" />

              <textarea name="message" rows="5" placeholder="Your Message" className="w-full p-3 bg-[#122a5c]/40 border border-[#ffffff33] text-white placeholder-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#61A5F9] resize-none transition-all duration-300" required></textarea>
            </div>

            <button
              className="mt-6 w-full py-3 rounded-lg bg-gradient-to-r from-[#468DE0] to-[#61A5F9] text-white font-semibold tracking-wide hover:shadow-[0_0_25px_rgba(70,141,224,0.6)] hover:scale-[1.03] transition-all duration-300"
              data-aos="zoom-in"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>
    </>
  )
}

export default Emailjs
