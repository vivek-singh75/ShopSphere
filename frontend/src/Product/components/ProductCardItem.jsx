import { FaCartArrowDown, FaStar } from "react-icons/fa";
import { CiHeart } from "react-icons/ci";
import { Link } from "react-router-dom";


import { useDispatch } from "react-redux";
import { addToCart } from "../../redux/slices/Cart.slice";


import useProductCardItem from "../hooks/useProductCardItem";

const ProductCardItem = ({ item }) => {
    const dispatch  = useDispatch()

    const {
        discountedPrice,
        originalPrice,
        handleAddToCart
    } = useProductCardItem(item);

    return (
        <Link
            to={`/product/${item._id}`}
            className="text-black no-underline block"
        >

            {/* Desktop */}
            <div className="hidden md:flex flex-col bg-cyan-100 h-71vh w-45vw lg:h-81vh lg:w-55vw rounded overflow-hidden hover:shadow-lg hover:scale-[1.02] transition duration-200">

                {/* Image */}
                <div className="px-2 py-2 relative">

                    <div className="absolute top-2 left-2 right-2 z-10 flex justify-between">

                        <span className="h-4 w-15 bg-red-400 text-white flex justify-center items-center rounded text-[10px]">
                            {Math.round(item.discountPercentage)}% OFF
                        </span>

                        <span className="text-xl">
                            <CiHeart />
                        </span>

                    </div>

                    <img
                        src={item.thumbnail}
                        alt={item.title}
                        className="py-5 h-35 w-full object-contain rounded-xl bg-white"
                    />

                </div>

                {/* Information */}
                <div className="px-2 flex-1">

                    <div className="flex items-center gap-1 text-sm">

                        <FaStar size={15} className="text-yellow-400" />

                        <span>{item.rating}</span>

                        <span className="text-gray-500">
                            ({item.reviews?.length || 0})
                        </span>

                    </div>

                    <h3 className="font-bold capitalize truncate">
                        {item.category}
                    </h3>

                    <p className="text-sm truncate">
                        {item.brand}
                    </p>

                    <div className="flex gap-2 items-center">

                        <span className="font-bold">
                            ₹{discountedPrice}
                        </span>

                        <span className="text-gray-500 text-sm line-through">
                            ₹{originalPrice}
                        </span>

                    </div>

                </div>

                {/* Add to Cart */}
                <div className="px-2 pb-2">

                    <button
                        type="button"
                        onClick={
                            // ()=>{dispatch(addToCart(item))
                            handleAddToCart  }
                        // }
                        
                        className="w-full flex items-center justify-center gap-2 text-blue-500 px-4 py-2 rounded border-2 border-blue-500 hover:bg-blue-500 hover:text-white transition"
                    >
                        <FaCartArrowDown />
                        Add to Cart
                    </button>

                </div>

            </div>

            {/* Mobile */}
            <div className="md:hidden py-2">

                <div className="flex w-full min-h-[25vh] gap-2 bg-cyan-100 rounded-md overflow-hidden">

                    {/* Image */}
                    <div className="bg-white border-10px border-cyan-100 w-[35vw] shrink-0">

                        <div className="flex justify-between items-center py-2">

                            <span className="h-4 w-15 bg-red-400 text-white flex justify-center items-center rounded text-[10px]">
                                {Math.round(item.discountPercentage)}% OFF
                            </span>

                            <span className="text-lg">
                                <CiHeart />
                            </span>

                        </div>

                        <img
                            src={item.thumbnail}
                            alt={item.title}
                            className="h-[15vh] w-full object-contain"
                        />

                    </div>

                    {/* Information */}
                    <div className="flex-1 py-3 pr-2 overflow-hidden">

                        <div className="flex items-center gap-1 text-sm">

                            <FaStar size={15} className="text-yellow-400" />

                            <span>{item.rating}</span>

                            <span className="text-gray-500">
                                ({item.reviews?.length || 0})
                            </span>

                        </div>

                        <h3 className="font-semibold capitalize truncate">
                            {item.category}
                        </h3>

                        <p className="text-sm truncate">
                            {item.brand}
                        </p>

                        <div className="flex gap-2 items-center">

                            <span className="font-bold">
                                ₹{discountedPrice}
                            </span>

                            <span className="text-gray-500 text-sm line-through">
                                ₹{originalPrice}
                            </span>

                        </div>

                        <button
                            type="button"
                            onClick={()=>{dispatch(addToCart(item))
                                handleAddToCart  }
                                }
                            className="mt-2 flex items-center justify-center gap-1 text-blue-500 px-3 py-2 rounded border-2 border-blue-500 text-xs hover:bg-blue-500 hover:text-white transition"
                        >
                            <FaCartArrowDown />
                            Add to Cart
                        </button>

                    </div>

                </div>

            </div>

        </Link>
    );
};

export default ProductCardItem;