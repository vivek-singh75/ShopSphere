import { configureStore } from "@reduxjs/toolkit";
import { cartReducer } from "./slices/Cart.slice";

const CART_STORAGE_KEY = "shopsphere_cart";

const loadCartState = () => {
  try {
    const saved = localStorage.getItem(CART_STORAGE_KEY);
    return saved ? JSON.parse(saved) : undefined;
  } catch {
    return undefined;
  }
};

const store = configureStore({
  reducer: {
    cart: cartReducer,
    // wishlist: wishlistReducer
  },
  preloadedState: {
    cart: loadCartState(),
  },
});

// store.js
let saveTimer = null;
let prevCartRef = store.getState().cart;

store.subscribe(() => {
  const nextCart = store.getState().cart;
  if (nextCart === prevCartRef) return;
  prevCartRef = nextCart;

  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try {
      localStorage.setItem("shopsphere_cart", JSON.stringify(nextCart));
    } catch {
      // ignore storage quota errors
    }
  }, 250);
});


export default store;
