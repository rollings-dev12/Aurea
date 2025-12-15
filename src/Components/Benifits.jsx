import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import backgroung from "../assets/background-2.jpg";
import { Benifit } from "../assets/Data";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const Benifits = () => {
  const textVariant = {
    hidden: { opacity: 0, x: 200 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 1, ease: "easeOut" },
    },
  };
  const imageVariant = {
    hidden: { opacity: 0, x: -200 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 1, ease: "easeOut" },
    },
  };
  return (
    <div className="w-full px-20 py-10">
      <div className="text-center">
        <p className="text-sm text-gray-700">
          {String.fromCharCode(8592)} Benefits {String.fromCharCode(8594)}
        </p>

        <h1 className="text-[40px] text-green-950 font-[poppins] font-bold">
          At Aurea, healthy skin starts with you.
        </h1>
      </div>
      <div className="flex sm:flex-col md:flex-row mt-7 gap-20 items-center">
        <motion.div
          variants={imageVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false }}
          className="w-[50%] overflow-hidden relative group rounded-t-full"
        >
          <img
            src={backgroung}
            alt=""
            className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110"
          />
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
            <button className="px-20 py-2 mt-8 rounded text-sm text-white font-[poppins] bg-green-900 hover:bg-green-950 transition-all duration-300 hover:scale-105">
              Shop Now {String.fromCharCode(8594)}
            </button>
          </div>
        </motion.div>

        <motion.div
          variants={textVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false }}
          className="w-[50%] lg:w-full mt-10"
        >
          {Benifit.map((item, index) => (
            <div key={index} className="flex item-center gap-10 mb-8">
              <div>
                <FontAwesomeIcon
                  icon={item.icon}
                  className="text-white p-6 bg-green-950"
                />
              </div>
              <div>
                <h2 className="text-green-950 text-2xl font-bold ">
                  {item.title}
                </h2>
                <p className="text-sm text-gray-700">{item.content}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Benifits;
