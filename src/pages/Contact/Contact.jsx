import React, { useState } from "react";
import { FaStar } from "react-icons/fa";
import { MdOutlineMessage } from "react-icons/md";
import { FaLocationDot } from "react-icons/fa6";
import { Link } from "react-router-dom";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });
  const [showModal, setShowModal] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowModal(true);
    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
      message: "",
    });
  };

  const closeModal = () => {
    setShowModal(false);
  };

  return (
    <>
      <div className="relative text-white">
        {/* Image Section with Text Overlay */}
        <div className="relative">
          <img
            src="/Images/contactbanner.jpg" // Replace with your uploaded image URL
            alt="Custom Software Development"
            className="w-full h-[800px] md:h-[600px] object-cover"
          />

          {/* Text Overlay */}
          <div className="absolute inset-0 flex flex-col sm:pt-20 pt-10 bg-black bg-opacity-50 px-6 py-12 sm:py-16">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 mt-20 text-white">
              Let’s Collaborate to Build Something Extraordinary
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-300 w-[90%] sm:w-[80%] mb-6">
              Have a question or a project in mind? Reach out to us, and let’s
              make it happen together.
            </p>
          </div>
        </div>
      </div>
      {/* Contact Form */}
      <div className="flex flex-col md:flex-row items-start rounded-lg w-full mx-auto space-y-8 md:space-y-0 md:space-x-8 sm:px-4">
        {/* Left Side */}
        <div className="flex flex-col items-center min-h-screen bg-[#f5f7fa] text-center justify-center p-8 rounded-lg w-full md:w-[50%] shadow-md">
          <h4 className="text-lg sm:text-2xl font-semibold text-black uppercase">
            Seeking a reliable tech partner? We’re your top choice in the
            industry.
          </h4>
          <h2 className="text-md sm:text-lg text-black mt-4">
            Share your vision with us, and we’ll assess your requirements to
            deliver a tailored solution designed for success.
          </h2>
          <h2 className="text-xl font-bold text-black mt-4">
            Contact us today to get started!
          </h2>

          <form onSubmit={handleSubmit} className="mt-6 space-y-6 w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {["name", "email", "phone", "company"].map((field, index) => (
                <div key={index} className="relative">
                  <label
                    className={`absolute top-3 left-3 text-sm text-gray-500 transition-all ${
                      formData[field] && "top-[-10px] text-xs text-black"
                    }`}
                  >
                    {field
                      .replace(/^\w/, (c) => c.toUpperCase())
                      .replace("_", " ")}
                  </label>
                  <input
                    type={field === "email" ? "email" : "text"}
                    name={field}
                    value={formData[field]}
                    onChange={handleChange}
                    placeholder={field
                      .replace(/^\w/, (c) => c.toUpperCase())
                      .replace("_", " ")}
                    className="border border-gray-300 p-3 rounded-lg w-full focus:outline-none focus:border-[#171717] text-black placeholder-transparent"
                  />
                </div>
              ))}
            </div>
            <div className="relative">
              <label
                className={`absolute top-3 left-3 text-sm text-gray-500 transition-all ${
                  formData.message && "top-[-10px] text-xs text-black"
                }`}
              >
                Message
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="How can we help you?"
                className="border border-gray-300 p-3 rounded-lg w-full h-32 focus:outline-none focus:border-[#171717] text-black placeholder-transparent"
              ></textarea>
            </div>
            <div className="flex items-center sm:flex-row flex-col justify-between">
              <button
                type="submit"
                className="text-white px-6 py-3 bg-[#171717] rounded-full hover:bg-[#272727] transition-all"
              >
                SEND REQUEST &rarr;
              </button>
              <p className="text-sm text-gray-600">
                or contact us at{" "}
                <span className="font-semibold text-[#171717]">
                  <Link
                    to="mailto:developers@colibyt.com"
                    className="text-gray-600"
                  >
                    developers@colibyt.com
                  </Link>
                </span>
              </p>
            </div>
          </form>
        </div>

        {/* Right Side */}
        <div className="flex flex-col justify-center min-h-screen rounded-lg w-full md:w-[30%] p-8">
          <h4 className="text-sm font-semibold text-black uppercase">
            You Are Here
          </h4>
          <h2 className="text-2xl sm:text-3xl font-bold text-black mt-4">
            Let's Start
          </h2>
          <p className="text-gray-600 mt-4">
            Initiating Your Journey to Success and Growth.
          </p>

          <div className="mt-6 space-y-6">
            {/* Email Section */}
            <div className="flex items-center space-x-4">
              <span className="border border-gray-300 text-black p-3 rounded-full">
                <MdOutlineMessage />
              </span>
              <p className="text-gray-600 break-words">
                <Link
                  to="mailto:developers@colibyt.com"
                  className="text-gray-600"
                >
                  developers@colibyt.com
                </Link>
              </p>
            </div>

            {/* Address Section */}
            <div className="flex items-center space-x-4">
              <span className="border border-gray-300 text-black p-3 rounded-full">
                <FaLocationDot />
              </span>
              <p className="text-gray-600 break-words leading-relaxed">
                <a
                  href="https://maps.app.goo.gl/ixEDuvSJQ4gzQ9Dv7?g_st=com.google.maps.preview.copy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600"
                >
                  9th/10th floor, Graphix 2, Block A, Industrial Area, Sector
                  62, Noida, Uttar Pradesh 201301
                </a>
              </p>
            </div>
            <div className="mt-8 space-y-4">
              <p className="text-gray-600 font-medium flex items-center">
                <span className="border border-black rounded-full p-2 text-sm mr-2">
                  01
                </span>
                <span>Share your requirements</span>
              </p>
              <p className="text-gray-600 font-medium flex items-center">
                <span className="border border-black rounded-full p-2 text-sm mr-2">
                  02
                </span>
                <span>Discuss them with our experts</span>
              </p>
              <p className="text-gray-600 font-medium flex items-center">
                <span className="border border-black rounded-full p-2 text-sm mr-2">
                  03
                </span>
                <span>Get a free quote</span>
              </p>
              <p className="text-gray-600 font-medium flex items-center">
                <span className="border border-black rounded-full p-2 text-sm mr-2">
                  04
                </span>
                <span>Start the project</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full">
            <h2 className="text-2xl font-semibold mb-4">Request Submitted</h2>
            <p className="text-gray-700 mb-6">
              Thank you for reaching out to us. We will get back to you soon!
            </p>
            <button
              onClick={closeModal}
              className="bg-[#171717] text-white px-4 py-2 rounded-lg hover:bg-[#272727] transition"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Contact;
