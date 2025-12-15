// src/redux/watchlistSlice.js
import { createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";

const initialState = {
  watchlist: [],
};

const watchlistSlice = createSlice({
  name: "watchlist",
  initialState,
  reducers: {
    addToWatchlist: (state, action) => {
      const existingItem = state.watchlist.find(
        (item) => item.id === action.payload.id
      );

      if (existingItem) {
        if (existingItem.quantity > 1) {
          existingItem.quantity -= 1;
        } else {
          state.watchlist = state.watchlist.filter(
            (item) => item.id !== action.payload.id
          );
          toast.info(`${action.payload.name} removed from watchlist`);
        }
      } else {
        state.watchlist.push({ ...action.payload, quantity: 1 });
        toast.success(`${action.payload.name} added to watchlist`);
      }
    },
    DeleteItemWatchList: (state, action) => {
      state.watchlist = state.watchlist.filter(
        (product) => product.id !== action.payload
      );
    },
  },
});

export const { addToWatchlist, DeleteItemWatchList } = watchlistSlice.actions;
export default watchlistSlice.reducer;
