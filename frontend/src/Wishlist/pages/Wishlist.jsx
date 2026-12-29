import { wishlistData } from "../data/wishlist.data";

import WishlistHeader from "../components/WishlistHeader";
import WishlistCard from "../components/WishlistCard";
import EmptyWishlist from "../components/EmptyWishlist";

const Wishlist = () => {

    const wishlist = wishlistData;

    const removeFromWishlist = (id) => {
        console.log("Remove:", id);
    };

    const addToCart = (product) => {
        console.log("Add to cart:", product);
    };

    return (
        <div className="min-h-screen bg-[#dbeafe] px-3 sm:px-5 lg:px-8 py-6">

            <div className="max-w-[1500px] mx-auto">

                <WishlistHeader count={wishlist.length} />

                {wishlist.length === 0 ? (

                    <EmptyWishlist />

                ) : (

                    <>
                        {/* Desktop Toolbar */}
                        <div className="hidden sm:flex bg-white rounded-lg px-5 py-3 mb-5 items-center justify-between shadow-sm">

                            <p className="font-semibold text-gray-700">
                                {wishlist.length} Products in your wishlist
                            </p>

                            <button className="border border-gray-300 px-5 py-2 rounded-lg hover:bg-gray-100 transition">
                                Sort By: Recently Added
                            </button>

                        </div>

                        <div className="max-w-[1450px] mx-auto">

                            {/* Desktop */}
                            <div className="hidden sm:grid grid-cols-2 lg:grid-cols-4 gap-4">

                                {wishlist.map((product) => (
                                    <WishlistCard
                                        key={product.id}
                                        product={product}
                                        removeFromWishlist={removeFromWishlist}
                                        addToCart={addToCart}
                                    />
                                ))}

                            </div>

                            {/* Mobile */}
                            <div className="sm:hidden flex flex-col gap-3">

                                {wishlist.map((product) => (
                                    <WishlistCard
                                        key={product.id}
                                        product={product}
                                        removeFromWishlist={removeFromWishlist}
                                        addToCart={addToCart}
                                        mobile={true}
                                    />
                                ))}

                            </div>

                        </div>
                    </>

                )}

            </div>

        </div>
    );
};

export default Wishlist;