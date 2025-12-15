import React from "react";
import { HeartIcon, EyeIcon } from "@heroicons/react/24/outline";
import Stars from "../Ui/Stars";
import { useDispatch, useSelector } from "react-redux";
import { AddtoCart } from "../redux/cartSlice";
import { addToWatchlist } from "../redux/watchlistSlice";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

const ProductItems = ({ item }) => {
  const diapatch = useDispatch();
  const watchlist = useSelector((state) => state.watchlist.watchlist);
  const isInWatchlist = watchlist.some((i) => i.id === item.id);

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:scale-105 transition-transform duration-200 relative">
      <div className="w-full h-48 flex justify-center items-center bg-gray-100 relative">
        <img
          src={item.img}
          alt={item.name}
          className="h-full w-auto object-contain"
        />
        {item.discount > 0 && (
          <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
            {item.discount}% OFF
          </span>
        )}
        <button
          className="absolute top-2 right-2 bg-white p-1 rounded-full shadow hover:bg-gray-100 transition"
          onClick={() => diapatch(addToWatchlist(item))}
        >
          {isInWatchlist ? (
            <HeartIcon className="h-5 w-5 text-green-500" />
          ) : (
            <HeartIcon className="h-5 w-5 text-red-800" />
          )}
        </button>

        <Link
          to={`/product/${item.id}`}
          className="absolute bottom-2 right-0 transform -translate-x-1/2
          bg-white p-2 rounded-full shadow hover:bg-gray-100 transition"
        >
          <EyeIcon className="h-5 w-5 text-red-500" />
        </Link>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold mb-2">{item.name}</h3>
        <div className="flex justify-between items-center mb-2">
          <p className="text-green-600 font-bold">
            ₦{item.price.toLocaleString()}
          </p>
          <span className="text-yellow-500 font-semibold flex items-center gap-1">
            {item.rating} <Stars />
          </span>
        </div>
        <button
          className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors duration-200"
          onClick={() => {
            diapatch(AddtoCart(item));
            toast.success("Item added to cart!");
          }}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductItems;
