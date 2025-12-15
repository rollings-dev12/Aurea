import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { IncreaseItem, DecreaseItem, DeleteItem } from "../redux/cartSlice";
import { Link } from "react-router-dom";

const Cart = () => {
  const dispatch = useDispatch();
  const cartItem = useSelector((state) => state.cart.cart);

  const formatCurrency = (amount) => {
    // Using Nigerian Naira symbol based on original code, adjust if necessary
    return `₦${amount.toLocaleString(undefined, {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    })}`;
  };

  const subtotal = cartItem.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="pt-24 px-4 lg:px-16 min-h-screen bg-gray-50">
      <h1 className="text-3xl font-extrabold text-gray-800 mb-10 text-center sm:text-left">
        Your Cart
      </h1>

      {/* Empty Cart */}
      {cartItem.length === 0 ? (
        <div className="text-center py-20 bg-white shadow-lg rounded-xl max-w-2xl mx-auto">
          <svg
            className="mx-auto h-16 w-16 text-green-500"
            xmlns="www.w3.org"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="2"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
            />
          </svg>
          <h1 className="text-2xl font-semibold text-gray-700 mt-4">
            Your cart is empty
          </h1>
          <p className="text-gray-500 mt-2">
            Looks like you haven't added anything yet. Start shopping! 😊
          </p>
          {/* Add a link back to shopping here if desired */}
        </div>
      ) : (
        <>
          {/* Main Layout Grid */}
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="lg:w-2/3">
              {/* Table Header (Desktop Only) */}
              <div className="hidden md:grid grid-cols-[2.5fr_1fr_1fr_1fr_0.5fr] p-4 bg-white rounded-lg shadow-sm font-semibold text-gray-600">
                <span>Product Details</span>
                <span className="text-center">Price</span>
                <span className="text-center">Quantity</span>
                <span className="text-center">Total</span>
                <span className="text-center"></span>{" "}
              </div>

              {/* Cart Items */}
              <div className="space-y-4 mt-4">
                {cartItem.map((item) => (
                  <div
                    key={item.id}
                    className="grid md:grid-cols-[2.5fr_1fr_1fr_1fr_0.5fr] grid-cols-1 gap-4 items-center bg-white rounded-xl shadow-lg p-4 hover:shadow-xl transition-shadow duration-300"
                  >
                    {/* Product */}
                    <div className="flex items-center gap-4">
                      <img
                        src={item.img}
                        alt={item.name}
                        className="w-24 h-24 object-cover rounded-lg border border-gray-200"
                      />
                      <div>
                        <h3 className="font-semibold text-lg text-gray-800">
                          {item.name}
                        </h3>
                        <p className="md:hidden text-green-600 mt-1">
                          {formatCurrency(item.price)}
                        </p>
                      </div>
                    </div>

                    {/* Price (Desktop Only) */}
                    <div className="hidden md:block font-semibold text-center text-green-600">
                      {formatCurrency(item.price)}
                    </div>

                    {/* Quantity Selector */}
                    <div className="flex items-center justify-center gap-3">
                      <button
                        className="bg-green-100 text-green-700 px-3 py-1 rounded-md hover:bg-green-500 hover:text-white transition duration-200 focus:outline-none focus:ring-2 focus:ring-green-500"
                        onClick={() => dispatch(DecreaseItem(item.id))}
                        aria-label={`Decrease quantity of ${item.name}`}
                      >
                        –
                      </button>
                      <span className="font-semibold text-gray-900 text-lg">
                        {item.quantity}
                      </span>
                      <button
                        className="bg-green-100 text-green-700 px-3 py-1 rounded-md hover:bg-green-500 hover:text-white transition duration-200 focus:outline-none focus:ring-2 focus:ring-green-500"
                        onClick={() => dispatch(IncreaseItem(item.id))}
                        aria-label={`Increase quantity of ${item.name}`}
                      >
                        +
                      </button>
                    </div>

                    {/* Total */}
                    <div className="font-bold text-center md:text-left text-gray-800">
                      <span className="md:hidden mr-2">Total:</span>
                      {formatCurrency(item.price * item.quantity)}
                    </div>

                    {/* Remove Button */}
                    <button
                      className="text-red-500 text-2xl font-bold hover:text-red-700 transition text-center focus:outline-none"
                      onClick={() => dispatch(DeleteItem(item.id))}
                      aria-label={`Remove ${item.name} from cart`}
                    >
                      &times;
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Summary Sidebar */}
            <div className="lg:w-1/3 mt-4 lg:mt-0">
              <div className="bg-white p-6 rounded-xl shadow-xl sticky top-24">
                <h2 className="text-2xl font-semibold mb-4 text-gray-800 border-b pb-3">
                  Order Summary
                </h2>

                <div className="flex justify-between items-center mb-6 text-xl">
                  <p className="text-gray-700 font-semibold">Subtotal:</p>
                  <p className="text-green-600 font-bold">
                    {formatCurrency(subtotal)}
                  </p>
                </div>

                <p className="text-sm text-gray-500 mb-6">
                  Shipping and taxes calculated at checkout.
                </p>

                <Link
                  to="/checkout"
                  className="w-full bg-green-600 text-white px-8 py-3 rounded-lg text-lg font-medium hover:bg-green-700 shadow-md transition duration-200 transform hover:scale-105"
                >
                  Proceed to Checkout
                </Link>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
