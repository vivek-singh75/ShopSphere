const ProductSkeleton = ({ count = 10 }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-3 p-3">

            {Array.from({ length: count }).map((_, index) => (
                <div
                    key={index}
                    className="bg-gray-200 rounded h-80 animate-pulse"
                />
            ))}

        </div>
    );
};

export default ProductSkeleton;