import React, { useState } from "react";
import { ProductData } from "../assets/productData";
import { useParams } from "react-router-dom";
import Star from "../Ui/Stars";
import { IncreaseItem, DecreaseItem, AddtoCart } from "../redux/cartSlice";
import { addToWatchlist } from "../redux/watchlistSlice";
import { useDispatch } from "react-redux";

const ProductDetails = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const [selectedSize, setSelectedSize] = useState("");

  const product = ProductData.find((p) => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="text-center mt-24 py-10 text-red-600 bg-white shadow-lg mx-auto max-w-lg rounded-lg">
        Product not found
      </div>
    );
  }
  const formatCurrency = (amount) => `₦${amount.toLocaleString()}`;

  return (
    <div className="pt-24 px-4 lg:px-16 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto bg-white shadow-xl rounded-2xl overflow-hidden p-4 md:p-8">
        {/* Main Product Grid (Image on left, Details on right) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          <div className="relative">
            <img
              src={product.img}
              alt={product.name}
              className="w-full h-auto object-cover rounded-lg shadow-md"
            />

            <p className="absolute top-4 left-4 bg-red-600 py-1 px-3 rounded-full text-white text-sm font-semibold">
              {product.percent || "SALE"}
            </p>
            {/* Wishlist/Eye Icons */}
            <div className=" flex flex-col gap-3 text-2xl text-gray-400">
              <button
                onClick={() => dispatch(addToWatchlist(product))}
                className="hover:text-red-500 transition absolute top-4 right-4"
              >
                <i className="fa-solid fa-heart"></i>
              </button>
              <button className="hover:text-gray-600 transition absolute bottom-4 right-4">
                <i className="fa-solid fa-eye"></i>
              </button>
            </div>
          </div>

          {/* Product Details & Actions Section */}
          <div className="flex flex-col justify-between">
            <div>
              <h1 className="text-3xl font-extrabold text-gray-900 mb-2">
                {product.name}
              </h1>
              <p className="text-gray-500 mb-4">Brand: *Generic Brand*</p>
              <div className="flex items-center mb-6">
                <Star
                  maxRating={5}
                  name="star"
                  activeColor="gold"
                  fontSize="20px"
                />
              </div>

              {/* Price */}
              <p className="text-4xl font-bold text-green-700 mb-6">
                {formatCurrency(product.price)}
                <span className="text-gray-400 text-lg line-through ml-3">
                  {formatCurrency(product.price * 1.2)}
                </span>
              </p>

              {/* Description */}
              <p className="text-gray-600 mb-8 leading-relaxed">
                {product.description}
              </p>

              {/* Options (Size Selector Example) */}
              <div className="mb-8">
                <label
                  htmlFor="size-select"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Select Size
                </label>
                <select
                  id="size-select"
                  value={selectedSize}
                  onChange={(e) => setSelectedSize(e.target.value)}
                  className="mt-1 block w-full pl-3 pr-10 py-3 text-base border-gray-300 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm rounded-md shadow-sm"
                >
                  <option value="">Choose an option</option>
                  <option value="S">Small</option>
                  <option value="M">Medium</option>
                  <option value="L">Large</option>
                  <option value="XL">X-Large</option>
                </select>
              </div>
            </div>

            {/* Action Buttons & Quantity */}
            <div className="flex items-center gap-4 mt-auto">
              <div className="flex items-center border border-gray-300 rounded-lg shadow-sm">
                <button
                  onClick={() => dispatch(DecreaseItem(product))}
                  className="p-3 text-gray-600 hover:bg-gray-100 rounded-l-lg transition"
                >
                  –
                </button>
                <span className="font-semibold text-gray-900 text-lg">
                  {product.quantity}
                </span>
                <button
                  onClick={() => dispatch(IncreaseItem(product))}
                  className="p-3 text-gray-600 hover:bg-gray-100 rounded-r-lg transition"
                >
                  +
                </button>
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={() => dispatch(AddtoCart(product))}
                className={`grow py-3 px-6 rounded-lg text-white font-semibold transition duration-300 shadow-lg  ${
                  !selectedSize
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-green-600 hover:bg-green-700"
                }`}
              >
                <i className="fas fa-cart-plus mr-2"></i>
                Add to Cart
              </button>
            </div>

            {/* Availability & Trust Signals */}
            <p className="mt-4 text-sm text-green-600 font-medium">
              In Stock & Ready to Ship
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
