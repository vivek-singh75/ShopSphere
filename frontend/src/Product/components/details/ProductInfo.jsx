import {
    FaStar,
    FaCartArrowDown,
    FaBolt
} from "react-icons/fa";

const ProductInfo = ({
    product,
    discountedPrice,
    selectedSize,
    setSelectedSize,
    quantity,
    increaseQty,
    decreaseQty,
    handleAddToCart
}) => {
    return (
        <div>

            {/* Stock */}
            <p className="text-green-600 font-semibold text-sm mb-2">
                {product.stock > 0 ? "● In Stock" : "● Out of Stock"}
            </p>

            {/* Title */}
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                {product.title}
            </h1>

            {/* Brand */}
            <p className="text-gray-500 mt-2">
                By <span className="font-semibold">{product.brand}</span>
            </p>

            {/* Rating */}
            <div className="flex flex-wrap items-center gap-3 mt-4">

                <div className="flex items-center gap-1 bg-green-600 text-white px-2 py-1 rounded">
                    <FaStar size={13} />
                    <span>{product.rating}</span>
                </div>

                <span className="text-gray-500">
                    ({product.reviews?.length || 0} Reviews)
                </span>

            </div>

            <hr className="my-5" />

            {/* Price */}
            <div className="flex items-center gap-3 flex-wrap">

                <h2 className="text-3xl font-bold text-gray-900">
                    ₹{discountedPrice}
                </h2>

                <p className="text-gray-400 line-through">
                    ₹{product.price}
                </p>

                <p className="text-green-600 font-bold">
                    {Math.round(product.discountPercentage)}% OFF
                </p>

            </div>

            <p className="text-sm text-gray-500 mt-2">
                Inclusive of all taxes
            </p>

            {/* Description */}
            <div className="mt-6">

                <h3 className="font-bold text-lg mb-2">
                    Product Description
                </h3>

                <p className="text-gray-600 leading-7">
                    {product.description}
                </p>

            </div>

            {/* Size */}
            <div className="mt-6">

                <h3 className="font-semibold mb-3">
                    Size:
                </h3>

                <div className="flex gap-3">

                    {["S", "M", "L", "XL", "XXL"].map((size) => (
                        <button
                            key={size}
                            onClick={() => setSelectedSize(size)}
                            className={`w-11 h-10 rounded border font-medium ${
                                selectedSize === size
                                    ? "border-blue-600 bg-blue-50 text-blue-600"
                                    : "border-gray-300 hover:border-blue-500"
                            }`}
                        >
                            {size}
                        </button>
                    ))}

                </div>

            </div>

            {/* Quantity */}
            <div className="mt-6">

                <h3 className="font-semibold mb-3">
                    Quantity
                </h3>

                <div className="flex items-center border border-gray-300 rounded-lg w-fit">

                    <button
                        onClick={decreaseQty}
                        className="px-4 py-2 text-xl hover:bg-gray-100"
                    >
                        -
                    </button>

                    <span className="px-5 font-semibold">
                        {quantity}
                    </span>

                    <button
                        onClick={increaseQty}
                        className="px-4 py-2 text-xl hover:bg-gray-100"
                    >
                        +
                    </button>

                </div>

            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mt-7">

                <button
                    onClick={handleAddToCart}
                    className="flex-1 flex justify-center items-center gap-2 border-2 border-blue-600 text-blue-600 py-3 rounded-lg font-semibold hover:bg-blue-50 transition"
                >
                    <FaCartArrowDown />
                    Add to Cart
                </button>

                <button className="flex-1 flex justify-center items-center gap-2 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
                    <FaBolt />
                    Buy Now
                </button>

            </div>

        </div>
    );
};

export default ProductInfo;