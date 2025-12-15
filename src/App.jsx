import React from "react";
import Navbar from "./Components/Navbar";
import Home from "./Pages/Home";
import Footer from "./Pages/Footer";
import Cream from "./Pages/Cream";
import { Routes, Route } from "react-router-dom";
import Soap from "./Pages/Soap";
import Lotions from "./Pages/Lotions";
import Perfumes from "./Pages/Perfumes";
import Blog from "./Pages/Blog";
import Contact from "./Pages/Contact";
import Faqs from "./Pages/Faqs";
import Cart from "./Pages/Cart";
import Watchlist from "./Pages/Watchlist";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Checkout from "./Pages/Checkout";
import ProductDetails from "./Pages/ProductDetails";
const App = () => {
  return (
    <div className="overflow-hidden">
      <Navbar />
      <ToastContainer
        position="top-right"
        autoClose={1500}
        toastStyle={{ marginTop: "45px" }}
      />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cream" element={<Cream />} />
        <Route path="/soap" element={<Soap />} />
        <Route path="/lotions" element={<Lotions />} />
        <Route path="/perfumes" element={<Perfumes />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faqs" element={<Faqs />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/watchlist" element={<Watchlist />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/product/:id" element={<ProductDetails />} />
      </Routes>

      <Footer />
    </div>
  );
};

export default App;
