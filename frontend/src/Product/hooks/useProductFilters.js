import { useState } from "react";

const useProductFilters = () => {
    const [price, setPrice] = useState(5000);

    const [selectedBrands, setSelectedBrands] = useState([]);

    const handleCheckbox = (brand) => {
        setSelectedBrands((prev) =>
            prev.includes(brand)
                ? prev.filter((item) => item !== brand)
                : [...prev, brand]
        );
    };

    return {
        price,
        setPrice,
        selectedBrands,
        handleCheckbox
    };
};

export default useProductFilters;