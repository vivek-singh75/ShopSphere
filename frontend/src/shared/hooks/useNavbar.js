import { useState } from "react";
import useCart from "../../Cart/hooks/useCart";

const useNavbar = () => {

    const [open, setOpen] = useState(false);

    const { cartHasItem } = useCart();

    const toggleMenu = () => {
        setOpen((prev) => !prev);
    };

    return {
        open,
        toggleMenu,
        cartHasItem
    };
};

export default useNavbar;