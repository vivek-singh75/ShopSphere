import useCart from "../../Cart/hooks/useCart";

const useProductCardItem = (item) => {

    const { addToCart } = useCart();

    const discountedPrice = (
        item.priceINR -
        (item.priceINR * Number(item.discountPercentage || 0)) / 100
    ).toFixed(2);

    const originalPrice = Number(item.priceINR).toFixed(2);

    const handleAddToCart = (e) => {

        e.preventDefault();
        e.stopPropagation();

        addToCart(item, 1);

        console.log(`${item.title} added in`);

        alert("Added to cart");
    };

    return {
        discountedPrice,
        originalPrice,
        handleAddToCart
    };
};

export default useProductCardItem;