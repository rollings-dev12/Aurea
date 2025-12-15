import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setProducts } from "../redux/productSlice";
import { ProductData } from "../assets/productData";
import ProductItems from "../Ui/ProductItems";

const NewProduct = () => {
  const dispatch = useDispatch();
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

  return (
    <div className="px-4 sm:px-6 lg:px-15 my-20">
      <div className="text-center my-3 font-[poppins]">
        <h2 className="text-[40px] text-green-950 font-bold ">
          Aurea New Products
        </h2>
        <p className="text-sm text-gray-700 py-4">
          Aurea new products that arrival this week
        </p>
      </div>

      {/* GRID — sm now shows 2 items */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {DisplayProduct.map((item, index) => (
          <ProductItems item={item} key={index} />
        ))}
      </div>
    </div>
  );
};

export default NewProduct;
