const ProductSpecifications = ({ product }) => {

    const specifications = [
        { label: "Category", value: product.category },
        { label: "Brand", value: product.brand },
        { label: "SKU", value: product.sku || "N/A" },
        { label: "Weight", value: product.weight || "N/A" },
        { label: "Stock", value: product.stock },
        {
            label: "Warranty",
            value: product.warrantyInformation || "N/A"
        }
    ];

    return (
        <div className="border-t mt-10 pt-8">

            <h2 className="text-2xl font-bold mb-6">
                Product Details
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-600">

                {specifications.map((item) => (
                    <p key={item.label}>
                        <strong>{item.label}:</strong> {item.value}
                    </p>
                ))}

            </div>

        </div>
    );
};

export default ProductSpecifications;