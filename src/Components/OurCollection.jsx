import React from "react";
import lotion from "../assets/joc1.jpg";
import soap from "../assets/joc2.jpg";
import CatigoresImage3 from "../assets/RealSkin.jpg";
import CatigoresImage4 from "../assets/joc2.jpg";
import { Link } from "react-router-dom";

const OurCollection = () => {
  return (
    <div className="container mx-auto mt-10">
      <h1 className="text-center text-2xl md:text-[40px] font-bold text-green-950">
        Check Out Out Product
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 p-6 mt-9">
        {/* Box 1 — Lotions */}
        <Link to="/lotions">
          <div className="relative w-full h-80 rounded-2xl md:col-span-2 shadow-xl overflow-hidden hover:scale-105 transition-transform duration-300">
            <img src={lotion} alt="" className="w-full h-full object-cover" />

            <div className="absolute inset-0 flex items-center justify-center">
              <p className="text-green-950  font-bold text-4xl drop-shadow-lg">
                Lotions
              </p>
            </div>
          </div>
        </Link>

        {/* Box 2 — Soaps */}
        <Link to="/soap">
          <div className="relative w-full h-80 rounded-2xl shadow-xl overflow-hidden hover:scale-105 transition-transform duration-300">
            <img src={soap} alt="" className="w-full h-full object-cover" />

            <div className="absolute inset-0 flex items-center justify-center">
              <p className="text-green-950  font-bold text-4xl drop-shadow-lg">
                Soaps
              </p>
            </div>
          </div>
        </Link>

        {/* Box 3 — Creams */}
        <Link to="/cream">
          <div className="relative w-full h-80 rounded-2xl shadow-xl overflow-hidden hover:scale-105 transition-transform duration-300">
            <img
              src={CatigoresImage3}
              alt=""
              className="w-full h-full object-cover"
            />

            <div className="absolute inset-0 flex items-center justify-center">
              <p className="text-green-950 font-bold text-4xl drop-shadow-lg">
                Creams
              </p>
            </div>
          </div>
        </Link>

        {/* Box 4 — Perfumes */}
        <Link to="/perfumes">
          <div className="relative w-full h-80 rounded-2xl md:col-span-3 shadow-xl overflow-hidden hover:scale-105 transition-transform duration-300">
            <img
              src={CatigoresImage4}
              alt=""
              className="w-full h-full object-cover"
            />

            <div className="absolute inset-0 flex items-center justify-center">
              <p className="text-green-950 font-bold text-4xl drop-shadow-lg">
                Perfumes
              </p>
            </div>
          </div>
        </Link>
      </div>

      <div className="flex item-center justify-center mt-6">
        <button className="px-20 py-3 rounded text-sm text-white font-[poppins] bg-green-900 hover:bg-green-950 transition-all duration-300 hover:scale-105">
          Order Now {String.fromCharCode(8594)}
        </button>
      </div>
    </div>
  );
};

export default OurCollection;
