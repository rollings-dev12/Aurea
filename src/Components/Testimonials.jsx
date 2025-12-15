import React, { useRef } from "react";
import { Testimonial } from "../assets/Data";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const Testimonials = () => {
  const sliderRef = useRef(null);

  const slideNext = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollLeft += sliderRef.current.clientWidth;
    }
  };

  const slidePrev = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollLeft -= sliderRef.current.clientWidth;
    }
  };

  return (
    <div className="mt-8 relative px-4">
      {/* Header */}
      <div className="text-center mb-8">
        <p className="text-sm text-gray-700">
          {String.fromCharCode(8592)} Benefits {String.fromCharCode(8594)}
        </p>
        <h1 className="text-2xl md:text-[40px] font-bold text-green-950 capitalize">
          See what our customers have to say
        </h1>
      </div>

      {/* Scroll Slider */}
      <div className="relative w-full">
        <div
          ref={sliderRef}
          className="flex gap-5 overflow-x-auto scroll-smooth no-scrollbar py-6"
        >
          {Testimonial.map((items, index) => (
            <div
              key={index}
              className="min-w-[85%] sm:min-w-[48%] md:min-w-[32%] lg:min-w-[30%]"
            >
              <div className="bg-white/5 backdrop-blur-md p-6 rounded-xl shadow-md border border-white/10 hover:shadow-lg transition-all duration-300">
                {/* Name + Stars */}
                <div className="flex items-center justify-between mb-4 flex-nowrap">
                  <div className="flex gap-3 items-center flex-nowrap">
                    <img
                      src={items.img}
                      alt={items.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <h2 className="text-lg font-semibold whitespace-nowrap">
                      {items.name}
                    </h2>
                  </div>

                  <div className="flex gap-1 mt-1 whitespace-nowrap">
                    {[...Array(4)].map((_, i) => (
                      <FontAwesomeIcon
                        key={i}
                        icon={items.icon}
                        className="text-yellow-400 text-sm"
                      />
                    ))}
                  </div>
                </div>

                {/* Content */}
                <p className="text-sm text-gray-700 md:text-base leading-relaxed font-[poppins]">
                  {items.content}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Prev Button */}
        <button
          onClick={slidePrev}
          className="absolute left-2 top-1/2 -translate-y-1/2 
            bg-green-900 text-white hover:bg-green-800 
            p-3 rounded-full shadow-md z-10 hidden sm:block"
        >
          &lt;
        </button>

        {/* Next Button */}
        <button
          onClick={slideNext}
          className="absolute right-2 top-1/2 -translate-y-1/2 
            bg-green-900 text-white hover:bg-green-800 
            p-3 rounded-full shadow-md z-10 hidden sm:block"
        >
          &gt;
        </button>
      </div>

      {/* Mobile Buttons */}
      <div className="flex justify-center gap-4 mt-6 sm:hidden">
        <button
          onClick={slidePrev}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-green-900 text-white hover:bg-green-800"
        >
          &lt;
        </button>
        <button
          onClick={slideNext}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-green-900 text-white hover:bg-green-800"
        >
          &gt;
        </button>
      </div>
    </div>
  );
};

export default Testimonials;
