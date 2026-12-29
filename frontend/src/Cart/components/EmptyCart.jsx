import { Link } from "react-router-dom";

const EmptyCart = () => {
    return (
        <div className="min-h-[70vh] flex flex-col justify-center items-center px-4">

            <div className="text-6xl mb-5">
                🛒
            </div>

            <h1 className="text-2xl font-bold">
                Your Cart is Empty
            </h1>

            <p className="text-gray-500 mt-2 text-center">
                Looks like you haven't added anything to your cart yet.
            </p>

            <Link
                to="/Products"
                className="mt-6 bg-blue-950 text-white px-6 py-3 rounded-lg"
            >
                Continue Shopping
            </Link>

        </div>
    );
};

export default EmptyCart;