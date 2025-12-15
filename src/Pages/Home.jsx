import React from "react";
import background from "../assets/back-2.jpg";
import OurViewers from "../Components/OurViewers";
import OurCollection from "../Components/OurCollection";
import Star from "../Ui/Star";
import MinAbout from "../Components/MinAbout";
import Testimonials from "../Components/Testimonials";
import OurCommunity from "../Components/OurCommunity.JSX";
import RealSkin from "../Components/RealSkin";
import NewProduct from "../Components/NewProduct";
import Trending from "../Components/Trending";
import Aureapicks from "../Components/Aureapicks";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
const Home = () => {
  return (
    <div className="w-full">
      <div className="w-full px-4 sm:px-8 md:px-18 py-10 sm:py-14 `bg-linear-to-r from-green-100 to-green-300">
        <div className="flex flex-col md:flex-row items-center gap-14 justify-between">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="mt-6 md:mt-10 text-center md:text-left"
          >
            <h5 className="text-sm text-gray-500">FREE DELIVERY WORLDWIDE</h5>
            <h1 className="text-4xl sm:text-5xl md:text-[60px] text-green-950 font-[poppins] font-extrabold leading-tight">
              Feed Your Skin, <br /> Find Your Glow.
            </h1>
            <p className="text-sm text-gray-500 py-2">Natural Inner Beauty</p>
            <p className="text-[14px] sm:text-[15px] text-gray-600 mb-2 max-w-md">
              Glow naturally with clean, effective, and cruelty-free skincare.
              Made with sustainable, skin-loving ingredients, each product is
              designed to give you healthy, radiant skin every day.
            </p>

            <hr className="border-green-950 mt-6 mb-4" />
            <button className="px-12 sm:px-20 py-3 rounded text-white text-sm font-[poppins] bg-green-900 hover:bg-green-950 transition-all duration-300 hover:scale-105">
              Order Now
            </button>
          </motion.div>

          <div className="w-full md:w-1/2 overflow-hidden relative max-h-screen group rounded-t-full mt-6 md:mt-0">
            <img
              src={background}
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
              <button className="px-12 sm:px-20 py-2 mt-6 rounded text-sm text-white font-[poppins] bg-green-900 hover:bg-green-950 transition-all duration-300 hover:scale-105">
                Shop Now {String.fromCharCode(8594)}
              </button>
            </div>
          </div>
        </div>
      </div>

      <OurViewers />
      <Trending />
      <OurCollection />
      <RealSkin />
      <NewProduct />
      <MinAbout />
      <Aureapicks />
      <Testimonials />
      <OurCommunity />
    </div>
  );
};

export default Home;
