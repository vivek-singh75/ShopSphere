import { Link } from "react-router-dom";

const CartSummary = ({
    subtotal,
    discount,
    delivery,
    total,
    mobile = false
}) => {
    return (
        <div
            className={`bg-white rounded-xl shadow-sm ${
                mobile ? "p-5 mt-5" : "p-6 h-fit"
            }`}
        >

            <h2 className={`text-xl font-bold ${mobile ? "mb-5" : "mb-6"}`}>
                Order Summary
            </h2>

            <div className="space-y-4">

                {/* Subtotal */}
                <div className="flex justify-between">

                    <span className="text-gray-600">
                        Subtotal
                    </span>

                    <span className="font-semibold">
                        ₹{subtotal.toFixed(2)}
                    </span>

                </div>

                {/* Delivery */}
                <div className="flex justify-between">

                    <span className="text-gray-600">
                        Delivery
                    </span>

                    <span
                        className={`font-semibold ${
                            delivery === 0
                                ? "text-green-600"
                                : "text-gray-900"
                        }`}
                    >
                        {delivery === 0
                            ? "FREE"
                            : `₹${delivery.toFixed(2)}`}
                    </span>

                </div>

                {/* Discount */}
                <div className="flex justify-between">

                    <span className="text-gray-600">
                        Discount
                    </span>

                    <span className="text-red-500 font-semibold">
                        -₹{discount.toFixed(2)}
                    </span>

                </div>

            </div>

            <hr className="my-5" />

            <div className="flex justify-between text-xl font-bold">

                <span>Total</span>

                <span>₹{total.toFixed(2)}</span>

            </div>

            {!mobile && (
                <p className="text-xs text-gray-500 mt-2">
                    Inclusive of all taxes
                </p>
            )}

            <button
                className={`w-full bg-blue-950 text-white py-3 rounded-lg mt-6 font-semibold ${
                    mobile ? "" : "hover:bg-blue-800 transition"
                }`}
            >
                Proceed to Checkout
            </button>

            <Link
                to="/Products"
                className="block w-full text-center text-blue-600 font-semibold mt-4"
            >
                Continue Shopping
            </Link>

        </div>
    );
};

export default CartSummary;