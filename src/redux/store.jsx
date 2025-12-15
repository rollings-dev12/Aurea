import { configureStore } from "@reduxjs/toolkit";
import productSlice from "../redux/productSlice";
import cartSlice from "../redux/cartSlice";
import watchlist from "../redux/watchlistSlice";

const store = configureStore({
  reducer: {
    products: productSlice,
    cart: cartSlice,
    watchlist: watchlist,
  },
});

export default store;
