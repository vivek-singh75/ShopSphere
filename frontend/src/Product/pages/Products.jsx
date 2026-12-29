import ProductCard from "../components/ProductCard";
import FilterSidebar from "../components/filters/FilterSidebar";
import useProductFilters from "../hooks/useProductFilters";

const Products = () => {

    const {
        price,
        setPrice,
        selectedBrands,
        handleCheckbox
    } = useProductFilters();

    return (
        <div>
            <div className="py-6 px-8 grid gap-1">

                <h4>
                    Home - <span className="text-blue-800">Product</span>
                </h4>

                <h1 className="font-bold text-3xl">
                    All Products
                </h1>

                <h3>Showing 1 to 10 of 100 Products</h3>

            </div>

            <div className="flex px-2">

                <div className="lg:px-4">

                    <FilterSidebar
                        price={price}
                        setPrice={setPrice}
                        selectedBrands={selectedBrands}
                        handleCheckbox={handleCheckbox}
                    />

                </div>

                <div className="w-[85%]">
                    <ProductCard price={price} />
                </div>

            </div>
        </div>
    );
};

export default Products;