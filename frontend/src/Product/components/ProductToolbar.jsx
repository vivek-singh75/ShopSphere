import { IoFilter } from "react-icons/io5";

const ProductToolbar = ({ total }) => {
    return (
        <div className="flex justify-between items-center h-8 px-3 md:px-5">

            <div className="flex gap-5 md:gap-10 items-center">

                <button className="flex items-center h-7 w-25 bg-white rounded gap-3 px-2">

                    <IoFilter size={15} />
                    Filter

                </button>

                <h4 className="hidden md:block">
                    {total} Products Found
                </h4>

            </div>

            <button className="h-7 w-35 bg-white rounded">
                Sort By:
            </button>

        </div>
    );
};

export default ProductToolbar;