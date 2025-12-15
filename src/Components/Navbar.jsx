import React, { useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [active, setActive] = useState("");
  const [openMenu, setOpenMenu] = useState(false);
  const cart = useSelector((state) => state.cart.cart);
  const totalQuatinty = cart
    ? cart.reduce((acc, item) => acc + item.quantity, 0)
    : 0;
  const WatchList = useSelector((state) => state.watchlist.watchlist);
  const totalWatchList = WatchList
    ? WatchList.reduce((acc, item) => acc + item.quantity, 0)
    : 0;

  const menuItems = [
    { label: "Story", path: "/story" },
    { label: "Manufacturing", path: "/manufacturing" },
    { label: "Blog", path: "/blog" },
    { label: "Contact Us", path: "/contact" },
    { label: "FAQS", path: "/faqs" },
  ];

  return (
    <div className="h-[60px] bg-green-900 text-white fixed top-0 left-0 w-full z-50 shadow">
      <nav className="flex justify-between items-center h-full px-6 md:px-12">
        {/* Logo */}
        <Link to="/">
          <h1 className="font-playfair text-[28px]">Aurea</h1>
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8">
          {menuItems.map((item) => (
            <li key={item.label}>
              <Link
                to={item.path}
                onClick={() => setActive(item.label)}
                className={`cursor-pointer text-sm transition-all duration-300 ${
                  active === item.label
                    ? "underline font-bold"
                    : "hover:text-gray-300"
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Icons & Mobile Hamburger */}
        <div className="flex items-center space-x-4">
          {/* Search Input */}
          <div className="hidden md:block relative">
            <input
              type="text"
              placeholder="Search"
              className="px-3 py-1 rounded text-black outline-none border"
            />
            <i className="fa-solid fa-magnifying-glass absolute right-2 top-1/2 -translate-y-1/2 text-black"></i>
          </div>

          {/* Icons */}
          <i className="fa-solid fa-magnifying-glass text-lg md:hidden"></i>
          <Link to="/cart" className="relative">
            <i className="fas fa-shopping-cart text-lg"></i>
            {/* to display the quatity */}
            {totalQuatinty > 0 && (
              <span className="absolute -top-4  -right-3 flex items-center justify-center h-5 w-5 text-xs font-semibold text-white bg-red-500 rounded-full">
                {totalQuatinty}
              </span>
            )}
          </Link>

          <Link to="/watchlist" className="relative">
            <i className="far fa-heart text-lg"></i>
            {/* to dispaly the total watch list */}
            {totalWatchList > 0 && (
              <span className="absolute -top-4  -right-3 flex items-center justify-center h-5 w-5 text-xs font-semibold text-white bg-red-500 rounded-full">
                {totalWatchList}
              </span>
            )}
          </Link>
          {/* Hamburger */}
          <button
            className="md:hidden text-2xl"
            onClick={() => setOpenMenu(true)}
          >
            ☰
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 left-0 w-64 h-full bg-green-800 shadow-lg z-50 transform transition-transform duration-300 ${
          openMenu ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Mobile Header */}
        <div className="p-5 flex justify-between items-center border-b border-green-700">
          <h2 className="text-xl font-bold">Menu</h2>
          <button className="text-2xl" onClick={() => setOpenMenu(false)}>
            ✕
          </button>
        </div>

        {/* Mobile Menu Items */}
        <ul className="flex flex-col p-5 gap-5">
          {menuItems.map((item) => (
            <li key={item.label}>
              <Link
                to={item.path}
                onClick={() => {
                  setActive(item.label);
                  setOpenMenu(false);
                }}
                className={`cursor-pointer text-lg transition-all duration-300 ${
                  active === item.label
                    ? "underline font-bold"
                    : "hover:text-gray-300"
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
