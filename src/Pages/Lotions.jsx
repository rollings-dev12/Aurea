import React, { useState } from "react";
import { useSelector } from "react-redux";
import ProductItems from "../Ui/ProductItems";
import CatigoresImage3 from "../assets/RealSkin.jpg";

const Cream = () => {
  const productsState = useSelector((state) => state.products);
  const productList = productsState.products || [];

  const OnlyLotion = productList.filter((p) => p.category === "Lotion");

  const subCategories = [
    "Moisturizing",
    "Whitening",
    "Kids",
    "Face",
    "Floral",
    "Repairing",
    "Brightening",
    "Refreshing",
  ];

  const [selectedSub, setSelectedSub] = useState(null);
  const [openFilter, setOpenFilter] = useState(false);

  const filteredCreams = selectedSub
    ? OnlyLotion.filter(
        (p) => p.subCategory.toLowerCase() === selectedSub.toLowerCase()
      )
    : OnlyLotion;

  return (
    <div>
      {/* HERO */}
      <div
        className="relative w-full h-72 rounded-xl overflow-hidden mb-10 bg-cover bg-[center_top_30%] flex items-center"
        style={{ backgroundImage: `url(${CatigoresImage3})` }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 px-10">
          <h1 className="sm:text-[10px] md:text-6xl font-bold text-green-950">
            Cream Collection
          </h1>
          <p className="text-white mt-2 text-lg w-3/4">
            Explore our premium range of nourishing skin creams made for all
            skin types.
          </p>
        </div>
      </div>

      {/* MOBILE FILTER BUTTON */}
      <button
        className="md:hidden mb-4 bg-green-600 text-white px-4 py-2 rounded-lg"
        onClick={() => setOpenFilter(true)}
      >
        Filter
      </button>

      <div className="flex gap-5 mb-4">
        {/* SIDEBAR (desktop) */}
        <div className="hidden md:block w-1/4">
          <ul className="flex flex-col gap-3">
            <li
              onClick={() => setSelectedSub(null)}
              className="px-4 py-2 rounded-full cursor-pointer bg-gray-200 text-gray-800 hover:bg-gray-300"
            >
              All
            </li>

            {subCategories.map((s, index) => (
              <li
                key={index}
                onClick={() => setSelectedSub(s)}
                className={`px-4 py-2 rounded-full cursor-pointer transition
                  ${
                    selectedSub === s
                      ? "bg-green-500 text-white"
                      : "bg-green-100 text-green-900 hover:bg-green-200"
                  }`}
              >
                {s}
              </li>
            ))}
          </ul>
        </div>

        {/* SLIDE-IN FILTER (mobile) */}
        <div
          className={`fixed top-0 left-0 h-full w-64 bg-white shadow-lg z-50 transform 
            transition-transform duration-300 md:hidden
            ${openFilter ? "translate-x-0" : "-translate-x-full"}
          `}
        >
          <div className="p-4 border-b flex justify-between items-center">
            <h2 className="text-xl font-bold">Filters</h2>
            <button
              onClick={() => setOpenFilter(false)}
              className="text-red-500 text-lg font-bold"
            >
              ✕
            </button>
          </div>

          <ul className="p-4 flex flex-col gap-4">
            <li
              onClick={() => {
                setSelectedSub(null);
                setOpenFilter(false);
              }}
              className="px-4 py-2 rounded-full cursor-pointer bg-gray-200 text-gray-800 hover:bg-gray-300"
            >
              All
            </li>

            {subCategories.map((s, index) => (
              <li
                key={index}
                onClick={() => {
                  setSelectedSub(s);
                  setOpenFilter(false);
                }}
                className={`px-4 py-2 rounded-full cursor-pointer transition
                  ${
                    selectedSub === s
                      ? "bg-green-500 text-white"
                      : "bg-green-100 text-green-900 hover:bg-green-200"
                  }`}
              >
                {s}
              </li>
            ))}
          </ul>
        </div>

        {/* PRODUCT GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 w-full">
          {filteredCreams.map((item, index) => (
            <ProductItems item={item} key={index} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Cream;
