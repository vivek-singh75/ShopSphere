import PriceRange from "./PriceRange";
import CategoryFilter from "./CategoryFilter";
import BrandFilter from "./BrandFilter";

const FilterSidebar = ({
    price,
    setPrice,
    selectedBrands,
    handleCheckbox
}) => {
    return (
        <div className="gap-2 hidden md:grid">

            <div>
                <CategoryFilter />
            </div>

            <div>
                <PriceRange
                    price={price}
                    setPrice={setPrice}
                />
            </div>

            <div>
                <BrandFilter
                    selectedBrands={selectedBrands}
                    handleCheckbox={handleCheckbox}
                />
            </div>

        </div>
    );
};

export default FilterSidebar;