import { FaTruck, FaShieldAlt } from "react-icons/fa";

const benefits = [
    {
        icon: FaTruck,
        title: "Free Delivery",
        description: "On orders over ₹499"
    },
    {
        icon: FaShieldAlt,
        title: "Secure Payment",
        description: "100% secure payment"
    },
    {
        icon: FaTruck,
        title: "Easy Returns",
        description: "7 days easy returns"
    }
];

const ProductBenefits = () => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t mt-10 pt-8">

            {benefits.map((item) => {
                const Icon = item.icon;

                return (
                    <div
                        key={item.title}
                        className="flex items-center gap-4"
                    >
                        <Icon className="text-blue-600 text-2xl" />

                        <div>
                            <h3 className="font-semibold">
                                {item.title}
                            </h3>

                            <p className="text-sm text-gray-500">
                                {item.description}
                            </p>
                        </div>
                    </div>
                );
            })}

        </div>
    );
};

export default ProductBenefits;