import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cart: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    AddtoCart: (state, action) => {
      const { id, price, ...rest } = action.payload;
      const exstingItem = state.cart.find((item) => item.id === id);
      if (exstingItem) {
        exstingItem.quantity += 1;
      } else {
        state.cart.push({
          id,
          price,
          quantity: 1,
          ...rest,
        });
      }
    },
    IncreaseItem: (state, action) => {
      const item = state.cart.find((product) => product.id === action.payload);
      if (item) item.quantity += 1;
    },
    DecreaseItem: (state, action) => {
      const item = state.cart.find((product) => product.id === action.payload);
      if (item && item.quantity > 1) item.quantity -= 1;
    },
    DeleteItem: (state, action) => {
      state.cart = state.cart.filter(
        (product) => product.id !== action.payload
      );
    },
  },
});

export const { AddtoCart, IncreaseItem, DecreaseItem, DeleteItem } =
  cartSlice.actions;
export default cartSlice.reducer;
