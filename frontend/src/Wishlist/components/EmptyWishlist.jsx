import { FaRegHeart, FaArrowLeft } from "react-icons/fa";
import { Link } from "react-router-dom";

const EmptyWishlist = () => {
    return (
        <div className="bg-white rounded-xl shadow-sm py-16 px-5 text-center">

            <div className="w-20 h-20 mx-auto rounded-full bg-blue-100 flex items-center justify-center">
                <FaRegHeart className="text-4xl text-blue-500" />
            </div>

            <h2 className="text-2xl font-bold mt-5">
                Your Wishlist is Empty
            </h2>

            <p className="text-gray-600 mt-2">
                Save your favorite products and find them here later.
            </p>

            <Link
                to="/products"
                className="inline-flex items-center gap-2 mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition"
            >
                <FaArrowLeft />
                Continue Shopping
            </Link>

        </div>
    );
};

export default EmptyWishlist;