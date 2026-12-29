import useProducts, { LIMIT } from "../hooks/useProducts";

import ProductGrid from "./ProductGrid";
import ProductSkeleton from "./ProductSkeleton";
import ProductToolbar from "./ProductToolbar";
import Pagination from "./Pagination";

const ProductCard = ({ price }) => {

    const {
        products,
        total,
        page,
        totalPages,
        loading,
        error,
        nextPage,
        previousPage,
        retryFetch
    } = useProducts(price);

    if (error) {
        return (
            <div className="flex flex-col justify-center items-center py-20">

                <h2 className="text-xl font-bold">
                    Something went wrong
                </h2>

                <button
                    onClick={retryFetch}
                    className="mt-4 bg-blue-950 text-white px-5 py-2 rounded"
                >
                    Try Again
                </button>

            </div>
        );
    }

    return (
        <div>

            <ProductToolbar total={total} />

            {loading ? (

                <ProductSkeleton count={LIMIT} />

            ) : (

                <ProductGrid products={products} />

            )}

            {!loading && totalPages > 0 && (

                <Pagination
                    page={page}
                    totalPages={totalPages}
                    nextPage={nextPage}
                    previousPage={previousPage}
                />

            )}

        </div>
    );
};

export default ProductCard;