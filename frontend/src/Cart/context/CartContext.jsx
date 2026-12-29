import { createContext, useEffect, useState } from "react";

import {
    addCartItem,
    increaseCartQuantity,
    decreaseCartQuantity,
    removeCartItem
} from "./cart.actions";

export const CartContext = createContext(null);

const CartProvider = ({ children }) => {

    const [cart, setCart] = useState(() => {
        const savedCart = localStorage.getItem("cart");

        return savedCart ? JSON.parse(savedCart) : [];
    });

    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cart));
    }, [cart]);

    const addToCart = (product, quantity = 1) => {
        setCart((prev) =>
            addCartItem(prev, product, quantity)
        );
    };

    const increaseQty = (_id) => {
        setCart((prev) =>
            increaseCartQuantity(prev, _id)
        );
    };

    const decreaseQty = (_id) => {
        setCart((prev) =>
            decreaseCartQuantity(prev, _id)
        );
    };

    const removeItem = (_id) => {
        setCart((prev) =>
            removeCartItem(prev, _id)
        );
    };

    return (
        <CartContext.Provider
            value={{
                cart,
                addToCart,
                increaseQty,
                decreaseQty,
                removeItem
            }}
        >
            {children}
        </CartContext.Provider>
    );
};

export default CartProvider;