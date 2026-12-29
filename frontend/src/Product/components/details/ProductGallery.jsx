const ProductGallery = ({ product, mainImage, setMainImage }) => {
    return (
        <div className="flex flex-col-reverse md:flex-row gap-4">

            {/* Thumbnails */}
            <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-visible">

                {product.images.map((image, index) => (
                    <button
                        key={index}
                        onClick={() => setMainImage(image)}
                        className={`min-w-20 w-20 h-20 border-2 rounded-lg overflow-hidden ${
                            mainImage === image
                                ? "border-blue-600"
                                : "border-gray-200"
                        }`}
                    >
                        <img
                            src={image}
                            alt={product.title}
                            className="w-full h-full object-contain"
                        />
                    </button>
                ))}

            </div>

            {/* Main Image */}
            <div className="flex-1 h-[350px] md:h-[450px] bg-gray-50 rounded-xl flex items-center justify-center relative">

                <span className="absolute top-4 left-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                    {Math.round(product.discountPercentage)}% OFF
                </span>

                <img
                    src={mainImage}
                    alt={product.title}
                    className="w-full h-full object-contain p-6"
                />

            </div>

        </div>
    );
};

export default ProductGallery;