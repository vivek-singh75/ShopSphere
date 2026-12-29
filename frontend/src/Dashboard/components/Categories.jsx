import { Link } from "react-router-dom";
import { categories } from "../data/categories";

const Categories = () => {
    return (
        <div className="flex flex-auto gap-10 justify-center mt-6 flex-wrap">

            {categories.map((category) => {

                const Icon = category.icon;

                return (
                    <div
                        key={category.text}
                        className="h-25 w-30 lg:h-35 lg:w-45 bg-amber-100 rounded-xl flex flex-col justify-center items-center"
                    >

                        <Link to={category.path}>
                            <Icon className="text-blue-400 text-5xl bg-blue-100 rounded-2xl p-2" />
                        </Link>

                        <h3 className="font-bold mt-2">
                            {category.text}
                        </h3>

                    </div>
                );
            })}

        </div>
    );
};

export default Categories;