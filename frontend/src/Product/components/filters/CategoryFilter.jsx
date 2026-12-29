import { BiCategory } from "react-icons/bi";

const categories = [
    { name: "All Categories", count: 20 },
    { name: "Fashion", count: 20 },
    { name: "Electronics", count: 20 },
    { name: "Home & Kitchen", count: 20 },
    { name: "Beauty", count: 20 },
    { name: "Sports", count: 20 }
];

const CategoryFilter = () => {
    return (
        <div className="bg-white md:w-45 lg:w-60 h-60 px-5 rounded">

            <div className="flex gap-1 py-4">
                <h3><BiCategory /></h3>
                <h3 className="flex font-bold">
                    Categories
                </h3>
            </div>

            <div>
                {categories.map((category, index) => (
                    <div
                        key={category.name}
                        className={`flex justify-between ${
                            index === 0 ? "text-blue-900" : ""
                        }`}
                    >
                        <h5>{category.name}</h5>
                        <h5>({category.count})</h5>
                    </div>
                ))}
            </div>

        </div>
    );
};

export default CategoryFilter;