import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { AddtoCart } from "../redux/cartSlice";
import { DeleteItemWatchList } from "../redux/watchlistSlice";
import { toast } from "react-toastify";

const Watchlist = () => {
  const dispatch = useDispatch();
  const watchlist = useSelector((state) => state.watchlist.watchlist);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center sm:text-left">
        My Watchlist
      </h1>

      {watchlist.length === 0 ? (
        <div className="text-center mt-20">
          <p className="text-gray-500 text-lg">Your watchlist is empty...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {watchlist.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition duration-200 flex flex-col"
            >
              <div className="relative w-full h-48 bg-gray-100">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-full h-full "
                />
              </div>

              <div className="p-4 flex flex-col grow">
                <h2 className="text-lg font-semibold text-gray-800 mb-1">
                  {item.name}
                </h2>
                {item.description && (
                  <p className="text-gray-500 text-sm mb-2 line-clamp-2">
                    {item.description}
                  </p>
                )}
                <p className="text-green-600 font-bold text-lg mb-4">
                  ₦{item.price?.toLocaleString()}
                </p>

                <div className="mt-auto flex justify-between items-center gap-2">
                  <button
                    className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
                    onClick={() => {
                      dispatch(AddtoCart(item));
                      toast.success("Item added to cart!");
                    }}
                  >
                    Add to Cart
                  </button>
                  <button
                    onClick={() => dispatch(DeleteItemWatchList(item.id))}
                    className="bg-red-500 text-white p-2 rounded-lg hover:bg-red-600 transition"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Watchlist;
