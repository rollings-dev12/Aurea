import React from "react";
import image from "../assets/back-2.jpg";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const MinAbout = () => {
  const textVariant = {
    hidden: { opacity: 0, x: -100 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 1, ease: "easeOut" },
    },
  };

  return (
    <div className="mt-10 px-6 sm:px-10 md:px-20 py-10 md:py-15 bg-linear-to-r from-green-100 to-green-200">
      <motion.div
        variants={textVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false }}
        className="flex flex-col md:flex-row gap-10 items-center"
      >
        {/* LEFT TEXT */}
        <div className="w-full md:w-[70%]">
          <p className="text-xs sm:text-sm text-gray-700">
            {String.fromCharCode(8592)} Benefits {String.fromCharCode(8594)}
          </p>

          <h1 className="text-2xl sm:text-3xl md:text-[40px] font-bold text-green-950 mt-2">
            Check Out Our Product
          </h1>

          <p className="text-sm sm:text-[15px] py-5 text-gray-800 leading-relaxed">
            Aurea is born from a desire to elevate natural beauty. We blend pure
            botanicals with modern, clean science. Each formula is crafted with
            care and intention. Our products nourish, hydrate, and restore the
            skin deeply. We believe in gentle, effective, and cruelty-free
            skincare. Inspired by nature, perfected through innovation. Aurea
            exists to reveal the radiance already within you.
          </p>

          <button className="px-10 sm:px-16 md:px-20 py-3 rounded text-sm text-white font-[poppins] bg-green-900 hover:bg-green-950 transition-all duration-300 hover:scale-105">
            Learn More {String.fromCharCode(8594)}
          </button>
        </div>

        {/* RIGHT IMAGE */}
        <div className="w-full md:w-[30%] h-[250px] sm:h-[300px] md:h-[20%] overflow-hidden relative group rounded-xl">
          <img
            src={image}
            alt=""
            className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110"
          />

          {/* HOVER OVERLAY */}
          <div
            className="absolute inset-0 bg-black/50 
               flex flex-col items-center justify-center text-center px-6
               translate-y-full group-hover:translate-y-0 
               transition-all duration-700 ease-out"
          >
            <h3 className="text-white text-lg font-semibold">Aurea Beauty</h3>

            <p className="text-white text-sm mt-2">
              Aurea is born from a desire to elevate natural beauty. We blend
              pure botanicals with modern, clean science.
            </p>

            <button className="px-12 sm:px-16 md:px-20 py-2 mt-6 rounded text-sm text-white font-[poppins] bg-green-900 hover:bg-green-950 transition-all duration-300 hover:scale-105">
              Shop Now {String.fromCharCode(8594)}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default MinAbout;
