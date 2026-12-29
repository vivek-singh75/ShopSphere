const CartItem = ({
    item,
    increaseQty,
    decreaseQty,
    removeItem,
    mobile = false
}) => {

    // Mobile UI
    if (mobile) {
        return (
            <div className="bg-white rounded-xl shadow-sm p-4">

                <div className="flex gap-4">

                    <img
                        src={item.image || item.thumbnail}
                        alt={item.name || item.title}
                        className="w-24 h-24 object-contain bg-gray-50 rounded-lg"
                    />

                    <div className="flex-1">

                        <div className="flex justify-between gap-2">

                            <h3 className="font-semibold text-sm">
                                {item.name || item.title}
                            </h3>

                            <button
                                onClick={() => removeItem(item._id)}
                                className="text-red-500"
                            >
                                🗑
                            </button>

                        </div>

                        <p className="text-green-600 text-xs mt-1">
                            In Stock
                        </p>

                        <p className="font-bold text-lg mt-2">
                            ₹{Number(item.price).toFixed(2)}
                        </p>

                        <div className="flex items-center border rounded-lg w-fit mt-3">

                            <button
                                onClick={() => decreaseQty(item._id)}
                                className="px-3 py-1"
                            >
                                −
                            </button>

                            <span className="px-3">
                                {item.quantity}
                            </span>

                            <button
                                onClick={() => increaseQty(item._id)}
                                className="px-3 py-1"
                            >
                                +
                            </button>

                        </div>

                    </div>

                </div>

            </div>
        );
    }

    // Desktop UI
    return (
        <div className="grid grid-cols-5 gap-4 items-center px-6 py-5 border-b">

            <div className="col-span-2 flex items-center gap-4">

                <img
                    src={item.image || item.thumbnail}
                    alt={item.name || item.title}
                    className="w-20 h-20 object-contain bg-gray-50 rounded-lg"
                />

                <div>

                    <h3 className="font-semibold text-gray-900">
                        {item.name || item.title}
                    </h3>

                    <p className="text-sm text-green-600 mt-1">
                        In Stock
                    </p>

                </div>

            </div>

            <p className="font-semibold">
                ₹{Number(item.price).toFixed(2)}
            </p>

            <div className="flex items-center border rounded-lg w-fit">

                <button
                    onClick={() => decreaseQty(item._id)}
                    className="px-3 py-1 hover:bg-gray-100"
                >
                    −
                </button>

                <span className="px-3 font-medium">
                    {item.quantity}
                </span>

                <button
                    onClick={() => increaseQty(item._id)}
                    className="px-3 py-1 hover:bg-gray-100"
                >
                    +
                </button>

            </div>

            <div className="flex items-center justify-between gap-3">

                <p className="font-bold">
                    ₹{(item.price * item.quantity).toFixed(2)}
                </p>

                <button
                    onClick={() => removeItem(item._id)}
                    className="text-red-500 hover:text-red-700"
                >
                    🗑
                </button>

            </div>

        </div>
    );
};

export default CartItem;