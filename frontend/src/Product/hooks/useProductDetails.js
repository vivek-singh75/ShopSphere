import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { productDetailsById } from "../api/product.api";
import { addCartItem } from "../../Cart/context/cart.actions";

const useProductDetails = (_id) => {

    const navigate = useNavigate();

    const [product, setProduct] = useState(null);
    const [mainImage, setMainImage] = useState("");
    const [quantity, setQuantity] = useState(1);
    const [selectedSize, setSelectedSize] = useState("M");

    useEffect(() => {
        const getProduct = async () => {
            try {
                const response = await productDetailsById({
                    productId: _id
                });

                setProduct(response.data.product);
                setMainImage(response.data.product.thumbnail);

            } catch (error) {
                console.log("Error while fetching product:", error);
            }
        };

        if (_id) {
            getProduct();
        }
    }, [_id]);

    const discountedPrice = product
        ? (
            product.price -
            (product.price * product.discountPercentage) / 100
        ).toFixed(2)
        : null;

    const increaseQty = () => {
        setQuantity((prev) =>
            Math.min(product.stock, prev + 1)
        );
    };

    const decreaseQty = () => {
        setQuantity((prev) =>
            Math.max(1, prev - 1)
        );
    };

    const handleAddToCart = () => {
        addToCart(product, quantity);

        alert("Added to cart");

        navigate("/ShoppingCart");
    };

    return {
        product,
        mainImage,
        setMainImage,
        quantity,
        selectedSize,
        setSelectedSize,
        discountedPrice,
        increaseQty,
        decreaseQty,
        handleAddToCart
    };
};

export default useProductDetails;