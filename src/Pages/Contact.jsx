import React from "react";

const Contact = () => {
  return (
    <div className="container mx-auto my-20 px-4 sm:px-6 lg:px-20">
      <h1 className="text-3xl sm:text-4xl font-bold text-green-900 mb-12 text-center">
        Contact Us
      </h1>

      <div className="flex flex-col lg:flex-row gap-10">
        {/* Contact Info */}
        <div className="lg:w-1/2 shadow-2xl p-6 rounded-xl bg-white">
          {/* Call Section */}
          <div className="border-b pb-6 mb-6">
            <div className="flex items-center gap-4">
              <div className="text-3xl bg-green-500 p-4 text-white rounded-full">
                <i className="fa-solid fa-phone"></i>
              </div>
              <h5 className="text-xl sm:text-2xl font-semibold text-black">
                Call Us
              </h5>
            </div>
            <p className="text-gray-700 mt-2">We are available 24/7</p>
            <p className="text-gray-800 font-medium mt-1">
              Phone: +887 486 873 543
            </p>
          </div>

          {/* Message Section */}
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="text-3xl bg-green-500 p-4 text-white rounded-full">
                <i className="fa-solid fa-message"></i>
              </div>
              <h5 className="text-xl sm:text-2xl font-semibold text-black">
                Write to Us
              </h5>
            </div>
            <p className="text-gray-700 mb-1">
              Fill out the form and we will contact you within 24 hours
            </p>
            <p className="text-gray-800 font-medium">
              Email: customer@igonirollings.com
            </p>
            <p className="text-gray-800 font-medium">
              Support: support@exclusive.com
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:w-1/2 shadow-2xl p-6 rounded-xl bg-white">
          <form className="flex flex-col gap-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="text"
                placeholder="Enter your name"
                required
                className="flex-1 border border-gray-300 rounded py-3 px-4 outline-none focus:ring-2 focus:ring-green-500"
              />
              <input
                type="email"
                placeholder="Enter your email"
                required
                className="flex-1 border border-gray-300 rounded py-3 px-4 outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
            <textarea
              className="border border-gray-300 rounded py-3 px-4 resize-none outline-none h-40 focus:ring-2 focus:ring-green-500"
              name="message"
              placeholder="Your message"
              required
            ></textarea>
            <div className="text-right">
              <button className="bg-green-500 hover:bg-green-600 text-white py-3 px-8 sm:px-12 rounded transition-all duration-300">
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
