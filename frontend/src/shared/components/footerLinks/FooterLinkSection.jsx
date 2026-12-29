import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Link } from "react-router-dom";

const FooterLinkSection = ({ title, links }) => {

    const [open, setOpen] = useState(false);

    return (
        <div>

            {/* Mobile */}
            <div className="md:hidden">

                <button
                    onClick={() => setOpen((prev) => !prev)}
                    className="w-full flex justify-between items-center text-white text-xl font-semibold"
                >
                    {title}

                    {open
                        ? <ChevronUp size={20} />
                        : <ChevronDown size={20} />
                    }

                </button>

                {open && (
                    <div className="flex flex-col gap-3 mt-4">

                        {links.map((item) => (
                            <Link
                                key={item.label}
                                to={item.path}
                            >
                                {item.label}
                            </Link>
                        ))}

                    </div>
                )}

            </div>

            {/* Desktop */}
            <div className="hidden md:block">

                <h2 className="text-white text-xl font-semibold mb-5">
                    {title}
                </h2>

                <div className="flex flex-col gap-3">

                    {links.map((item) => (
                        <Link
                            key={item.label}
                            to={item.path}
                            className="hover:text-blue-500 duration-300"
                        >
                            {item.label}
                        </Link>
                    ))}

                </div>

            </div>

        </div>
    );
};

export default FooterLinkSection;