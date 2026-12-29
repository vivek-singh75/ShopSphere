import { FaHeart } from "react-icons/fa";
import { Link } from "react-router-dom";

const WishlistHeader = ({ count }) => {
    return (
        <>
            {/* Breadcrumb */}
            <div className="text-sm sm:text-base mb-3">

                <Link
                    to="/"
                    className="text-gray-700 hover:text-blue-600"
                >
                    Home
                </Link>

                <span className="mx-2">-</span>

                <span className="text-blue-600">
                    Wishlist
                </span>

            </div>

            {/* Wishlist Heading */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">

                <div>
                    <h1 className="text-3xl sm:text-4xl font-bold text-black">
                        My Wishlist
                    </h1>

                    <p className="text-gray-700 mt-1">
                        Save your favorite products for later
                    </p>
                </div>

                <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg shadow-sm w-fit">

                    <FaHeart className="text-red-500" />

                    <span className="font-semibold">
                        {count} Items
                    </span>

                </div>

            </div>
        </>
    );
};

export default WishlistHeader;