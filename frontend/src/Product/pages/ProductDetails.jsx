import { Link, useParams } from "react-router-dom";

import useProductDetails from "../hooks/useProductDetails";

import ProductGallery from "../components/details/ProductGallery";
import ProductInfo from "../components/details/ProductInfo";
import ProductBenefits from "../components/details/ProductBenefits";
import ProductSpecifications from "../components/details/ProductSpecifications";

const ProductDetails = () => {

    const { _id } = useParams();

    const {
        product,
        mainImage,
        setMainImage,
        quantity,
        selectedSize,
        setSelectedSize,
        discountedPrice,
        increaseQty,
        decreaseQty,
        handleAddToCart
    } = useProductDetails(_id);

    if (!product) {
        return (
            <div className="min-h-screen flex justify-center items-center">

                <div className="text-center">

                    <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-700 rounded-full animate-spin mx-auto"></div>

                    <p className="mt-4 text-gray-600">
                        Loading product...
                    </p>

                </div>

            </div>
        );
    }

    return (
        <div className="bg-gray-50 min-h-screen py-6 px-4 md:px-8 lg:px-16">

            {/* Breadcrumb */}
            <div className="max-w-7xl mx-auto mb-6 flex items-center gap-2 text-sm">

                <Link to="/" className="text-blue-600 hover:underline">
                    Home
                </Link>

                <span>/</span>

                <Link to="/products" className="text-blue-600 hover:underline">
                    Products
                </Link>

                <span>/</span>

                <span className="text-gray-500 truncate">
                    {product.title}
                </span>

            </div>

            {/* Main Product Section */}
            <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-sm p-4 md:p-8">

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                    <ProductGallery
                        product={product}
                        mainImage={mainImage}
                        setMainImage={setMainImage}
                    />

                    <ProductInfo
                        product={product}
                        discountedPrice={discountedPrice}
                        selectedSize={selectedSize}
                        setSelectedSize={setSelectedSize}
                        quantity={quantity}
                        increaseQty={increaseQty}
                        decreaseQty={decreaseQty}
                        handleAddToCart={handleAddToCart}
                    />

                </div>

                <ProductBenefits />

                <ProductSpecifications product={product} />

            </div>

        </div>
    );
};

export default ProductDetails;