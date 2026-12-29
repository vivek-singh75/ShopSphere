import Hero from "../components/Hero";
import Categories from "../components/Categories";

const Home = () => {
    return (
        <div>

            <Hero />

            <div className="py-10">

                <h3 className="font-bold text-2xl text-center">
                    Shop By Categories
                </h3>

                <Categories />

            </div>

        </div>
    );
};

export default Home;