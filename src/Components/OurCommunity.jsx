import React from "react";
import joc1 from "../assets/joc1.jpg";
import joc2 from "../assets/joc2.jpg";
import joc3 from "../assets/joc3.jpg";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const OurCommunity = () => {
  return (
    <div className="my-10">
      <h1 className=" text-sm md:text-[40px] text-green-950 font-[poppins] font-bold text-center mb-10">
        Join our community, <br />
        where healthy skin begins.
      </h1>

      <div className="flex flex-col md:flex-row md:h-[300px] overflow-hidden gap-4 md:gap-0">
        {/* LEFT TEXT BOX */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="bg-linear-to-r from-green-100 to-green-300 flex-2 p-5 text-center pt-15"
        >
          <h1 className="text-[40px] text-green-950 font-[poppins] font-bold">
            Join community
          </h1>
          <p className="mt-2 text-sm text-gray-900 md:text-base font-[poppins]">
            Connect, learn, and glow with us.
          </p>

          <button className="px-8 py-2 mt-4 rounded text-sm text-white font-[poppins] bg-green-900 hover:bg-green-950 transition-all duration-300 hover:scale-105 items-center">
            <i className="fa-brands fa-instagram text-2xl"></i> Instagram
          </button>
        </motion.div>

        {/* IMAGE 1 */}
        <div className="h-[200px] md:h-full overflow-hidden">
          <img
            src={joc3}
            alt=""
            className="h-full w-full md:w-[200px] hover:md:w-[300px] object-cover object-[25%] transition-all duration-300"
          />
        </div>

        {/* IMAGE 2 */}
        <div className="h-[200px] md:h-full overflow-hidden">
          <img
            src={joc2}
            alt=""
            className="h-full w-full md:w-[200px] hover:md:w-[300px] object-cover object-[25%] transition-all duration-300"
          />
        </div>

        {/* IMAGE 3 */}
        <div className="h-[200px] md:h-full overflow-hidden">
          <img
            src={joc1}
            alt=""
            className="h-full w-full md:w-[200px] hover:md:w-[300px] object-cover object-[25%] transition-all duration-300"
          />
        </div>
      </div>
      <div className="flex justify-between items-center mt-7 px-7 text-green-900 font-[poppins]">
        <div className="flex  items-center  gap-2">
          <i className="fa-solid fa-headset text-2xl"></i>
          <h2 className="text-sm md:text-base text-gray-700">
            Chat with our Team
          </h2>
        </div>

        <div className="flex  items-center gap-2">
          <i className="fa-solid fa-truck-fast text-2xl"></i>
          <h2 className="text-sm md:text-base text-gray-700">
            National Delivery
          </h2>
        </div>

        <div className="flex  items-center gap-2">
          <i className="fa-solid fa-eye text-2xl"></i>
          <h2 className="text-sm md:text-base text-gray-700">
            Over 100+ views
          </h2>
        </div>

        <div className="flex  items-center gap-2">
          <i className="fa-solid fa-award text-2xl"></i>
          <h2 className="text-sm md:text-base text-gray-700">
            Quality Product
          </h2>
        </div>
      </div>
    </div>
  );
};

export default OurCommunity;
