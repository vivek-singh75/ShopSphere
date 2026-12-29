import useCart from "../hooks/useCart";

import CartItem from "../components/CartItem";
import CartSummary from "../components/CartSummary";
import EmptyCart from "../components/EmptyCart";

const Cart = () => {

    const {
        cart,
        increaseQty,
        decreaseQty,
        removeItem,
        subtotal,
        discount,
        delivery,
        total
    } = useCart();

    if (cart.length === 0) {
        return <EmptyCart />;
    }

    return (
        <div className="min-h-screen bg-gray-50">

            <main className="max-w-7xl mx-auto px-4 md:px-8 py-8">

                {/* Heading */}
                <div className="mb-6">

                    <h1 className="text-3xl font-bold text-gray-900">
                        My Cart
                    </h1>

                    <p className="text-gray-500 mt-2">
                        {cart.length} Items in your cart
                    </p>

                </div>

                {/* Desktop */}
                <div className="hidden lg:grid grid-cols-3 gap-6">

                    <div className="col-span-2 bg-white rounded-xl shadow-sm overflow-hidden">

                        <div className="grid grid-cols-5 gap-4 px-6 py-4 border-b font-semibold text-gray-600">
                            <div className="col-span-2">Product</div>
                            <div>Price</div>
                            <div>Quantity</div>
                            <div>Total</div>
                        </div>

                        {cart.map((item) => (
                            <CartItem
                                key={item._id}
                                item={item}
                                increaseQty={increaseQty}
                                decreaseQty={decreaseQty}
                                removeItem={removeItem}
                            />
                        ))}

                    </div>

                    <CartSummary
                        subtotal={subtotal}
                        discount={discount}
                        delivery={delivery}
                        total={total}
                    />

                </div>

                {/* Mobile */}
                <div className="lg:hidden">

                    <div className="space-y-4">

                        {cart.map((item) => (
                            <CartItem
                                key={item._id}
                                item={item}
                                increaseQty={increaseQty}
                                decreaseQty={decreaseQty}
                                removeItem={removeItem}
                                mobile={true}
                            />
                        ))}

                    </div>

                    <CartSummary
                        subtotal={subtotal}
                        discount={discount}
                        delivery={delivery}
                        total={total}
                        mobile={true}
                    />

                </div>

            </main>

        </div>
    );
};

export default Cart;