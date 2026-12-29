import { Fragment } from "react";
import { TiPencil } from "react-icons/ti";

const brands = ["Nike", "Adidas", "Zara", "Puma", "Apple"];

const BrandFilter = ({ selectedBrands, handleCheckbox }) => {
    return (
        <div>
            <div className="bg-white md:w-45 lg:w-60 h-60 px-5 rounded">

                <div>
                    <h3>
                        <TiPencil />
                        Brands
                    </h3>
                </div>

                <div>
                    {brands.map((brand, index) => (
                        <Fragment key={brand}>
                            <label>
                                <input
                                    type="checkbox"
                                    checked={selectedBrands.includes(brand)}
                                    onChange={() => handleCheckbox(brand)}
                                />
                                {brand}
                            </label>

                            {index !== brands.length - 1 && <br />}
                        </Fragment>
                    ))}

                    <h3>Selected Brands:</h3>

                    <p>{selectedBrands.join(", ")}</p>
                </div>

            </div>
        </div>
    );
};

export default BrandFilter;