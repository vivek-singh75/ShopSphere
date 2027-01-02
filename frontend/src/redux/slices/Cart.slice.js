import { createSlice } from "@reduxjs/toolkit";
import {
    addCartItem,
    increaseCartQuantity,
    decreaseCartQuantity,
    removeCartItem} from "../../Cart/context/cart.actions"

const CART_STORAGE_KEY = "shopsphere_cart";

const loadInitialCart = () => {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    const cartItem = Array.isArray(parsed) ? parsed : [];
    return { cartItem, cartlen: cartItem.length };
  } catch {
    return { cartItem: [], cartlen: 0 };
  }
};

const { cartItem: initialCartItems, cartlen: initialCartLen } = loadInitialCart();

const initialState = {
  cartItems: initialCartItems,
  cartLen: initialCartLen,
};

const cartSlice = createSlice({
    name : "cart",
    initialState,
    reducers: {
        addToCart : (state , action)=>{    
            
            state.cartItems = addCartItem(state.cartItems , action.payload) 
            state.cartLen = state.cartItems.length; 
            console.log(state.cartLen)
        },
        increaseQty: (state, action) => {
            state.cartItems = increaseCartQuantity(state.cartItems, action.payload);
            state.cartLen = state.cartItems.length;
        },
        decreaseQty: (state, action) => {
            state.cartItems = decreaseCartQuantity(state.cartItems, action.payload);
            state.cartLen = state.cartItems.length;
        },
        removeItem: (state, action) => {
            state.cartItems = removeCartItem(state.cartItems, action.payload);
            state.cartLen = state.cartItems.length;
        },
    }
    
})



export const {addToCart ,increaseQty ,decreaseQty, removeItem} = cartSlice.actions;
export const cartReducer =  cartSlice.reducer;