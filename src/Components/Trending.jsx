import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setProducts } from "../redux/productSlice";
import { ProductData } from "../assets/productData";
import ProductItems from "../Ui/ProductItems";

const Trending = () => {
  const dispatch = useDispatch();
  const sliderRef = useRef(null);
  const [scrollAmount, setScrollAmount] = useState(0);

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

  const slideNext = () => {
    sliderRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
  };

  const slidePrev = () => {
    sliderRef.current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
  };

  //chosseing the screen for the slider
  useEffect(() => {
    const updateSlideWidth = () => {
      if (!sliderRef.current) return;

      if (window.innerWidth < 640) {
        setScrollAmount(sliderRef.current.offsetWidth);
      } else if (window.innerWidth < 1024) {
        setScrollAmount(sliderRef.current.offsetWidth / 2);
      } else if (window.innerWidth < 1280) {
        setScrollAmount(sliderRef.current.offsetWidth / 3);
      } else {
        setScrollAmount(sliderRef.current.offsetWidth / 4);
      }
    };

    updateSlideWidth();
    window.addEventListener("resize", updateSlideWidth);

    return () => window.removeEventListener("resize", updateSlideWidth);
  }, []);

  return (
    <div className="bg-linear-to-r from-green-100 to-green-300 w-full">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center py-6 font-[poppins]">
          <h2 className="text-[32px] md:text-[40px] text-green-950 font-bold">
            Trending
          </h2>
          <p className="text-sm text-gray-700 mt-1">
            Aurea new products that arrived this week
          </p>
        </div>

        <div className="relative w-full">
          {/* Scroll slider */}
          <div
            ref={sliderRef}
            className="flex gap-5 overflow-x-auto scroll-smooth no-scrollbar py-5"
          >
            {DisplayProduct.map((item, index) => (
              <div
                key={index}
                className="min-w-[80%] sm:min-w-[45%] md:min-w-[30%] lg:min-w-[23%]"
              >
                <ProductItems item={item} />
              </div>
            ))}
          </div>

          {/* Prev button */}
          <button
            onClick={slidePrev}
            className="absolute left-2 top-1/2 -translate-y-1/2 
              bg-green-900 text-white hover:bg-green-800 
              p-2 rounded-full shadow-md z-10 hidden sm:block"
          >
            &lt;
          </button>

          {/* Next button */}
          <button
            onClick={slideNext}
            className="absolute right-2 top-1/2 -translate-y-1/2 
              bg-green-900 text-white hover:bg-green-800 
              p-2 rounded-full shadow-md z-10 hidden sm:block"
          >
            &gt;
          </button>
        </div>
      </div>
    </div>
  );
};

export default Trending;
