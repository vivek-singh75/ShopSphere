import { createContext } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
    addToCart as addToCartSlice,
    increaseQty as increaseQtySlice,
    decreaseQty as decreaseQtySlice,
    removeItem as removeItemSlice,
} from "../../redux/slices/Cart.slice";

export const CartContext = createContext(null);

const CartProvider = ({ children }) => {
    const dispatch = useDispatch();
    const cart = useSelector((state) => state.cart?.cartItems ?? []);

    const addToCart = (product) => {
        dispatch(addToCartSlice(product));
    };

    const increaseQty = (_id) => {
        dispatch(increaseQtySlice(_id));
    };

    const decreaseQty = (_id) => {
        dispatch(decreaseQtySlice(_id));
    };

    const removeItem = (_id) => {
        dispatch(removeItemSlice(_id));
    };

    return (
        <CartContext.Provider
            value={{
                cart,
                addToCart,
                increaseQty,
                decreaseQty,
                removeItem,
            }}
        >
            {children}
        </CartContext.Provider>
    );
};

export default CartProvider;
