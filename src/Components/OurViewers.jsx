import React from "react";

const OurViewers = () => {
  return (
    <div className="bg-green-950 py-10 px-4">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-center gap-10">
        {/* LEFT TEXT */}
        <div className="text-center md:text-left">
          <h2 className="text-white text-base sm:text-lg font-medium">
            Trusted by over 10,000+ clients
          </h2>
          <h2 className="text-white text-base sm:text-lg font-medium">
            Worldwide since 2025
          </h2>
        </div>

        {/* STATS CONTAINER */}
        <div className="flex flex-col sm:flex-row gap-6 sm:gap-10 text-center">
          {/* RATING BOX */}
          <div className="border border-white px-6 py-4 rounded-lg">
            <h1 className="text-4xl sm:text-5xl text-white font-bold">4.8</h1>

            <div className="flex justify-center mt-2">
              <i className="fas fa-star text-yellow-400"></i>
              <i className="fas fa-star text-yellow-400"></i>
              <i className="fas fa-star text-yellow-400"></i>
              <i className="fas fa-star text-yellow-400"></i>
            </div>

            <p className="text-sm text-white mt-2">4,800 ratings</p>
          </div>

          {/* SOLD BOX */}
          <div className="border border-white px-6 py-4 rounded-lg">
            <h1 className="text-4xl sm:text-5xl text-white font-bold">1.7M</h1>
            <p className="text-sm text-white">Worldwide Products</p>
            <p className="text-sm text-white">Sold Per Year</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurViewers;
