import ProductCardItem from "./ProductCardItem";

const ProductGrid = ({ products }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-3 p-3">

            {products.length > 0 ? (

                products.map((item) => (
                    <ProductCardItem
                        key={item._id}
                        item={item}
                    />
                ))

            ) : (

                <div className="col-span-full flex justify-center items-center py-20">

                    <h2 className="text-xl font-semibold">
                        No products found in this price range.
                    </h2>

                </div>

            )}

        </div>
    );
};

export default ProductGrid;