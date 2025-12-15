import React from "react";
import RealSkin from "../assets/RealSkin.jpg";
import RealSkins from "../assets/joc2.jpg";
import image from "../assets/Soap.jpg";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const Blog = () => {
  const textVariant = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <div
        className="relative w-full h-64 sm:h-96 md:h-[500px] rounded-xl overflow-hidden mb-10 bg-cover  bg-[center_top_25%]  flex items-center justify-start"
        style={{ backgroundImage: `url(${RealSkin})` }}
      >
        <h1 className="text-white text-2xl sm:text-4xl md:text-5xl font-bold bg-green-700 px-4 py-3 rounded-2xl">
          Welcome to Our Blog
        </h1>
      </div>

      {/* Story Section */}
      <div className="flex flex-col lg:flex-row gap-10 lg:gap-20 px-6 sm:px-12 lg:px-20 mb-16 items-center">
        <div className="lg:w-1/2">
          <img
            src={RealSkins}
            alt="Our Story"
            className="rounded-xl shadow-lg w-full h-auto object-cover"
          />
        </div>
        <div className="lg:w-1/2">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-green-950">
            Our Story
          </h2>
          <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-3">
            Launched in 2025, Exclusive is South Asia's premier online shopping
            marketplace with an active presence in Bangladesh. Supported by a
            wide range of tailored marketing data and service solutions,
            Exclusive has 10,500 sellers, 300 brands, and serves 3 million
            customers across the region.
          </p>
          <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
            Exclusive offers more than 1 million products and continues to grow
            rapidly. We provide a diverse assortment across various categories,
            delivering quality and choice to our customers.
          </p>
        </div>
      </div>

      {/* Product Section */}
      <div className="bg-gradient-to-r from-green-100 to-green-200 py-10 px-6 sm:px-12 md:px-20 rounded-xl mb-16">
        <motion.div
          variants={textVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false }}
          className="flex flex-col md:flex-row gap-8 items-center"
        >
          {/* Left Text */}
          <div className="md:w-2/3">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-green-950 mb-4">
              Check Out Our Products
            </h2>
            <p className="text-gray-800 text-sm sm:text-base leading-relaxed mb-5">
              Aurea is born from a desire to elevate natural beauty. We blend
              pure botanicals with modern, clean science. Each formula is
              crafted with care and intention. Our products nourish, hydrate,
              and restore the skin deeply. We believe in gentle, effective, and
              cruelty-free skincare. Inspired by nature, perfected through
              innovation.
            </p>
            <button className="bg-green-900 hover:bg-green-950 text-white px-8 sm:px-12 py-3 rounded-md font-medium transition-all duration-300 hover:scale-105">
              Learn More →
            </button>
          </div>

          {/* Right Image */}
          <div className="md:w-1/3 h-64 sm:h-80 md:h-72 relative overflow-hidden rounded-xl group shadow-lg">
            <img
              src={image}
              alt="Product"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-center px-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
              <h3 className="text-white font-semibold text-lg mb-2">
                Aurea Beauty
              </h3>
              <p className="text-white text-sm">
                We blend pure botanicals with modern, clean science to elevate
                your natural beauty.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Blog;
