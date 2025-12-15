import React, { useRef, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setProducts } from "../redux/productSlice";
import { ProductData } from "../assets/productData";

import ProductItems from "../Ui/ProductItems";
import { ProductDatass } from "../assets/Data";
import { HeartIcon, EyeIcon } from "@heroicons/react/24/outline";
import Stars from "../Ui/Stars";

const Aureapicks = () => {
  const dispatch = useDispatch();
  const sliderRef = useRef(null);

  const productsState = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(setProducts(ProductData));
  }, [dispatch]);

  const DisplayProduct = productsState.products?.length
    ? [
        ...productsState.products
          .filter((p) => p.category === "Cream")
          .slice(0, 3),
        ...productsState.products
          .filter((p) => p.category === "Soap")
          .slice(0, 2),
        ...productsState.products
          .filter((p) => p.category === "Perfume")
          .slice(0, 2),
        ...productsState.products
          .filter((p) => p.category === "Lotion")
          .slice(0, 1),
      ]
    : [];

  const product = ProductDatass[0];

  // SLIDE FUNCTIONS
  const slideNext = () => {
    sliderRef.current.scrollLeft += sliderRef.current.clientWidth;
  };

  const slidePrev = () => {
    sliderRef.current.scrollLeft -= sliderRef.current.clientWidth;
  };

  return (
    <div className="px-5 lg:px-15 my-10 font-[poppins]">
      <h2 className="text-[35px] md:text-[40px] text-green-950 font-bold text-center my-7">
        Aurea Trending Product
      </h2>

      <div className="flex flex-col lg:flex-row items-center gap-6 relative">
        {/*FEATURED PRODUCT */}
        <div className="shrink-0 w-full lg:w-1/3 shadow-md bg-white pb-6 rounded-2xl hover:scale-105 transition-transform duration-200">
          <div className="group relative w-full h-[420px] overflow-hidden cursor-pointer">
            <img
              src={product.img}
              className="w-full h-full object-cover transition-all duration-700 group-hover:opacity-0 group-hover:scale-95"
            />
            <img
              src={product.hoverImg}
              className="absolute inset-0 w-full h-full object-cover opacity-0 transition-all duration-700 group-hover:opacity-100 group-hover:scale-105"
            />

            {product.discount > 0 && (
              <span className="absolute top-5 left-4 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                {product.discount}% OFF
              </span>
            )}
            <button className="absolute top-3 right-3 bg-white p-2 rounded-full shadow hover:bg-gray-100 transition">
              <HeartIcon className="h-6 w-6 text-red-500" />
            </button>
            <button className="absolute bottom-3 right-3 bg-white p-2 rounded-full shadow hover:bg-gray-100 transition">
              <EyeIcon className="h-6 w-6 text-red-500" />
            </button>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2 px-3">{product.name}</h3>

            <div className="flex gap-10 items-center mb-2 px-3">
              <p className="text-green-600 font-bold">
                ₦{product.price.toLocaleString()}
              </p>
              <span className="text-yellow-500 font-semibold flex items-center gap-1">
                {product.rating} <Stars />
              </span>
            </div>

            <button className="w-full bg-green-600 text-white py-2 hover:bg-green-700 transition-colors duration-200 mt-3">
              Add to Cart
            </button>
          </div>
        </div>

        {/* RIGHT CUSTOM SLIDER */}
        <div className="flex-1 w-full relative">
          {/* CARDS */}
          <div
            ref={sliderRef}
            className="flex gap-6 overflow-x-auto scroll-smooth no-scrollbar py-4"
          >
            {DisplayProduct.map((item, index) => (
              <div
                key={index}
                className="min-w-[90%] sm:min-w-[48%] md:min-w-[33%]"
              >
                <ProductItems item={item} />
              </div>
            ))}
          </div>

          {/* MOBILE BUTTONS */}
          <div className="flex justify-center items-center gap-4 mt-2 ">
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
      </div>
    </div>
  );
};

export default Aureapicks;
