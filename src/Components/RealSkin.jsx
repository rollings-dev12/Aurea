import React from "react";
import RealSkins from "../assets/RealSkin.jpg";
import Real from "../assets/cream.jpg";

const RealSkin = () => {
  return (
    <div className="mt-20">
      <div className="flex flex-col md:flex-row items-center h-auto md:h-[300px] overflow-hidden">
        <div className="relative flex-2 w-full h-full">
          <img
            src={RealSkins}
            alt=""
            className="w-full h-full object-cover object-[50%_20%]"
          />
          <div className="absolute top-10 left-5 z-30 max-w-100 text-white">
            <h1 className="sm:text-[25px] md:text-[40px] text-green-950 font-bold">
              Skin-Care for Every Shade of Beautiful
            </h1>
            <p className="mt-2 sm:text-[19px] md:text-sm text-gray-900 ">
              Gentle, effective, and made for you. Because healthy skin is
              always in.
            </p>

            <button className="px-8 py-2 mt-4 rounded text-sm text-white font-[poppins] bg-green-900 hover:bg-green-950 transition-all duration-300 hover:scale-105">
              Shop Now →
            </button>
          </div>
        </div>
        <div className="flex-1 w-full h-full mt-4 md:mt-0">
          <img
            src={Real}
            alt=""
            className="w-full h-full object-cover object-[25%]"
          />
        </div>
      </div>
    </div>
  );
};

export default RealSkin;
