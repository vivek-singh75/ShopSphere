import { useEffect, useState } from "react";
import { allProducts } from "../api/product.api";

export const LIMIT = 10;

const USD_TO_INR = 1;

const useProducts = (price) => {

    const [products, setProducts] = useState([]);
    const [skip, setSkip] = useState(0);
    const [total, setTotal] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [retry, setRetry] = useState(0);

    const page = Math.floor(skip / LIMIT) + 1;

    const totalPages = Math.ceil(total / LIMIT);

    useEffect(() => {

        let active = true;

        const getProducts = async () => {

            try {
                setLoading(true);
                setError(false);

                const response = await allProducts(
                    LIMIT,
                    skip,
                    price
                );

                if (!active) return;

                setProducts(response.data.productData);

                setTotal(response.data.totalProducts);

            } catch (error) {

                if (!active) return;

                console.error("Failed to fetch products:", error);

                setError(true);

            } finally {

                if (active) {
                    setLoading(false);
                }

            }
        };

        getProducts();

        return () => {
            active = false;
        };

    }, [skip, price, retry]);

    // Reset page when price changes
    useEffect(() => {
        setSkip(0);
    }, [price]);

    const productsWithINR = products.map((item) => ({
        ...item,
        priceINR: Number(item.price) * USD_TO_INR
    }));

    const nextPage = () => {
        if (page < totalPages) {
            setSkip((prev) => prev + LIMIT);
        }
    };

    const previousPage = () => {
        if (skip >= LIMIT) {
            setSkip((prev) => prev - LIMIT);
        }
    };

    const retryFetch = () => {
        setRetry((prev) => prev + 1);
    };

    return {
        products: productsWithINR,
        total,
        page,
        totalPages,
        loading,
        error,
        nextPage,
        previousPage,
        retryFetch
    };
};

export default useProducts;