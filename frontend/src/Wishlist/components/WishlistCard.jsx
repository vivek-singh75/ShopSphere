import {
    FaHeart,
    FaShoppingCart,
    FaTrash,
    FaStar
} from "react-icons/fa";

import { Link } from "react-router-dom";

const WishlistCard = ({
    product,
    removeFromWishlist,
    addToCart,
    mobile = false
}) => {

    const price = (product.price * 83).toFixed(2);

    const oldPrice = (product.oldPrice * 83).toFixed(2);

    // Mobile UI
    if (mobile) {
        return (
            <div className="bg-[#c9f7fa] rounded-lg p-2.5 shadow-sm">

                <div className="flex gap-3">

                    {/* Product Image */}
                    <div className="relative w-[115px] h-[115px] shrink-0">

                        <span className="absolute top-1 left-1 z-10 bg-[#ff5b67] text-white text-[9px] font-semibold px-1.5 py-1 rounded">
                            {Math.round(product.discountPercentage)}% OFF
                        </span>

                        <Link to={`/product/${product.id}`}>

                            <div className="w-full h-full bg-white rounded-lg flex items-center justify-center overflow-hidden">

                                <img
                                    src={product.thumbnail}
                                    alt={product.title}
                                    className="w-full h-full object-contain p-2"
                                />

                            </div>

                        </Link>

                    </div>

                    {/* Product Information */}
                    <div className="flex-1 min-w-0">

                        <div className="flex justify-between gap-2">

                            <h2 className="font-bold text-sm leading-tight line-clamp-2">
                                {product.title}
                            </h2>

                            <button
                                onClick={() => removeFromWishlist(product.id)}
                                className="shrink-0 w-7 h-7 bg-white rounded-full flex items-center justify-center shadow-sm"
                            >
                                <FaHeart className="text-red-500 text-sm" />
                            </button>

                        </div>

                        <p className="text-gray-600 text-xs mt-1">
                            {product.category}
                        </p>

                        <div className="flex items-center gap-1 mt-1">

                            <FaStar className="text-yellow-400 text-xs" />

                            <span className="text-xs font-medium">
                                {product.rating}
                            </span>

                            <span className="text-gray-500 text-[11px]">
                                ({product.reviews})
                            </span>

                        </div>

                        <div className="flex items-center gap-2 mt-1">

                            <span className="font-bold text-base">
                                ₹{price}
                            </span>

                            <span className="text-gray-500 line-through text-[10px]">
                                ₹{oldPrice}
                            </span>

                        </div>

                        {/* Buttons */}
                        <div className="flex gap-2 mt-2">

                            <button
                                onClick={() => removeFromWishlist(product.id)}
                                className="flex-1 bg-white border border-gray-400 rounded-md py-1.5 text-xs font-medium flex items-center justify-center gap-1"
                            >
                                <FaTrash className="text-[10px]" />
                                Remove
                            </button>

                            <button
                                onClick={() => addToCart(product)}
                                className="flex-1 bg-blue-500 text-white rounded-md py-1.5 text-xs font-medium flex items-center justify-center gap-1"
                            >
                                <FaShoppingCart className="text-[10px]" />
                                Add Cart
                            </button>

                        </div>

                    </div>

                </div>

            </div>
        );
    }

    // Desktop UI
    return (
        <div className="bg-[#c9f7fa] rounded-lg p-2 shadow-sm hover:shadow-md transition">

            <div className="relative">

                <span className="absolute top-2 left-2 z-10 bg-[#ff5b67] text-white text-[11px] font-semibold px-2 py-1 rounded">
                    {Math.round(product.discountPercentage)}% OFF
                </span>

                <button
                    onClick={() => removeFromWishlist(product.id)}
                    className="absolute top-2 right-2 z-10 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm hover:scale-105 transition"
                >
                    <FaHeart className="text-red-500 text-sm" />
                </button>

                <Link to={`/product/${product.id}`}>

                    <div className="bg-white rounded-lg h-[150px] flex items-center justify-center overflow-hidden">

                        <img
                            src={product.thumbnail}
                            alt={product.title}
                            className="w-full h-full object-contain p-3 hover:scale-105 transition duration-300"
                        />

                    </div>

                </Link>

            </div>

            {/* Product Information */}
            <div className="px-1 pt-2">

                <div className="flex items-center gap-1 text-sm mb-1">

                    <FaStar className="text-yellow-400 text-xs" />

                    <span className="font-medium">
                        {product.rating}
                    </span>

                    <span className="text-gray-500 text-xs">
                        ({product.reviews})
                    </span>

                </div>

                <h2 className="font-bold text-base truncate">
                    {product.title}
                </h2>

                <p className="text-gray-600 text-xs mb-1">
                    {product.category}
                </p>

                <div className="flex items-center gap-2 mb-2">

                    <span className="font-bold text-lg">
                        ₹{price}
                    </span>

                    <span className="text-gray-500 line-through text-xs">
                        ₹{oldPrice}
                    </span>

                </div>

                {/* Buttons */}
                <div className="flex gap-2">

                    <button
                        onClick={() => removeFromWishlist(product.id)}
                        className="flex-1 bg-white border border-gray-400 rounded-md py-2 text-sm font-medium flex items-center justify-center gap-1 hover:bg-gray-100 transition"
                    >
                        <FaTrash className="text-xs" />
                        Remove
                    </button>

                    <button
                        onClick={() => addToCart(product)}
                        className="flex-1 border border-blue-500 text-blue-500 rounded-md py-2 text-sm font-medium flex items-center justify-center gap-1 hover:bg-blue-500 hover:text-white transition"
                    >
                        <FaShoppingCart className="text-xs" />
                        Cart
                    </button>

                </div>

            </div>

        </div>
    );
};

export default WishlistCard;