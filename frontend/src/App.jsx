import React from "react";
import "./index.css";
import { Routes, Route } from "react-router-dom";

// Shared Components
import Navbar from "./shared/components/Navbar";
import Footer from "./shared/components/Footer";

// Dashboard
import Home from "./Dashboard/pages/Home";

// Product
import Products from "./Product/pages/Products";
import ProductDetails from "./Product/pages/ProductDetails";
import PageCategories from "./Product/pages/PageCategories";

// Cart
import Cart from "./Cart/pages/Cart";
import CartProvider from "./Cart/context/CartContext";

// Wishlist
import Wishlist from "./Wishlist/pages/Wishlist";

const App = () => {
    return (
        <CartProvider>

            <div className="bg-blue-100">

                <Navbar />

                <Routes>

                    <Route path="/" element={<Home />} />

                    <Route path="/Products" element={<Products />} />

                    <Route
                        path="/product/:_id"
                        element={<ProductDetails />}
                    />

                    <Route
                        path="/PageCategories"
                        element={<PageCategories />}
                    />

                    <Route
                        path="/ShoppingCart"
                        element={<Cart />}
                    />

                    <Route
                        path="/Heart"
                        element={<Wishlist />}
                    />

                </Routes>

                <Footer />

            </div>

        </CartProvider>
    );
};

export default App;