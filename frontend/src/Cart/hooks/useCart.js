import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const useCart = () => {

    const context = useContext(CartContext);

    if (!context) {
        throw new Error("useCart must be used inside CartProvider");
    }

    const { cart } = context;

    const subtotal = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    const discount = cart.reduce((total, item) => {
        const itemDiscount =
            (item.price * item.discountPercentage) / 100;

        return total + itemDiscount * item.quantity;
    }, 0);

    const delivery = subtotal >= 499 ? 0 : 49;

    const total = subtotal - discount + delivery;

    const cartCount = cart.reduce(
        (count, item) => count + item.quantity,
        0
    );

    const cartHasItem = cart.length > 0;

    return {
        ...context,
        subtotal,
        discount,
        delivery,
        total,
        cartCount,
        cartHasItem
    };
};

export default useCart;