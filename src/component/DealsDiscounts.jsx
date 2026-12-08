
import { Clock3, Users, MapPin } from "lucide-react";

import dealsImage1 from "../assets/deals1.jpg";
import dealsImage2 from "../assets/deals2.jpg";
import dealsImage3 from "../assets/deals3.jpg";

const deals = [
    {
        id: 1,
        image: dealsImage1,
        days: "7 Day / 6 Night",
        guests: "Max : 10",
        location: "Malaysia",
        title: "Tour To Satorini",
        description:
            "Amet consectetur. Vulputate commodo felis molestie risus ornare nulla amet et. Libero commodo sagittis adipiscing quis. Habitant adipiscing.",
        price: "$1300 - $1500",
        reverse: false,
    },
    {
        id: 2,
        image: dealsImage2,
        days: "7 Day / 6 Night",
        guests: "Max : 10",
        location: "Malaysia",
        title: "Tour To Satorini",
        description:
            "Amet consectetur. Vulputate commodo felis molestie risus ornare nulla amet et. Libero commodo sagittis adipiscing quis. Habitant adipiscing.",
        price: "$1300 - $1500",
        reverse: true,
    },
    {
        id: 3,
        image: dealsImage3,
        days: "7 Day / 6 Night",
        guests: "Max : 10",
        location: "Malaysia",
        title: "Tour To Satorini",
        description:
            "Amet consectetur. Vulputate commodo felis molestie risus ornare nulla amet et. Libero commodo sagittis adipiscing quis. Habitant adipiscing.",
        price: "$1300 - $1500",
        reverse: false,
    },
];

const DealsDiscounts = () => {
    return (
        <section className="max-w-[1170px] mx-auto px-4 py-16 md:py-20">

            {/* Section Heading */}
            <div className="text-center max-w-[650px] mx-auto mb-10 md:mb-12">
                <h2 className="text-[#131318] text-3xl md:text-4xl font-extrabold mb-4">
                    Deals & Discounts
                </h2>

                <p className="text-[#5A5A5D] text-sm md:text-base leading-7">
                    Dolor sit amet consectetur. Diam volutpat neque habitasse
                    pharetra odio sit massa. Sodales dictumst nec nibh pellentesque.
                </p>
            </div>

            {/* Deals Cards */}
            <div className="flex flex-col gap-6">

                {deals.map((deal) => (
                    <div
                        key={deal.id}
                        className="relative min-h-[480px] md:min-h-[500px] bg-cover bg-center bg-no-repeat rounded-2xl overflow-hidden flex items-center justify-center p-4 sm:p-6 md:p-10"
                        style={{
                            backgroundImage: `url(${deal.image})`,
                        }}
                    >

                        {/* Dark Overlay */}
                        <div className="absolute inset-0 bg-black/10"></div>

                        {/* Details Panel */}
                        <div
                            className={`relative z-10 w-full md:w-[58%] lg:w-[55%] p-5 sm:p-7 md:p-8 rounded-2xl border border-white/70 bg-white/85 backdrop-blur-md shadow-xl ${deal.reverse
                                    ? "md:mr-auto"
                                    : "md:ml-auto"
                                }`}
                        >

                            {/* Tour Information */}
                            <div className="flex flex-wrap items-center gap-x-5 gap-y-3 mb-5">

                                <div className="flex items-center gap-2 text-[#5A5A5D] text-xs sm:text-sm">
                                    <Clock3 size={16} className="text-[#FF5400]" />
                                    <span>{deal.days}</span>
                                </div>

                                <div className="flex items-center gap-2 text-[#5A5A5D] text-xs sm:text-sm">
                                    <Users size={16} className="text-[#FF5400]" />
                                    <span>{deal.guests}</span>
                                </div>

                                <div className="flex items-center gap-2 text-[#5A5A5D] text-xs sm:text-sm">
                                    <MapPin size={16} className="text-[#FF5400]" />
                                    <span>{deal.location}</span>
                                </div>

                            </div>

                            {/* Tour Title */}
                            <h3 className="text-[#131318] text-xl sm:text-2xl font-extrabold mb-3">
                                {deal.title}
                            </h3>

                            {/* Description */}
                            <p className="text-[#5A5A5D] text-sm sm:text-base leading-7 mb-4">
                                {deal.description}
                            </p>

                            {/* Price */}
                            <h4 className="text-[#FF5400] text-lg font-extrabold mb-5">
                                Price: {deal.price}
                            </h4>

                            {/* Book Now */}
                            <button
                                type="button"
                                className="bg-[#FF5400] hover:bg-[#e64d00] text-white text-sm font-bold px-7 py-3 rounded-lg transition-all duration-300 hover:shadow-lg active:scale-95 cursor-pointer"
                            >
                                Book Now
                            </button>

                        </div>
                    </div>
                ))}

            </div>

            {/* See All Packages */}
            <div className="text-center mt-10">
                <button
                    type="button"
                    className="bg-[#FF5400] hover:bg-[#e64d00] text-white text-base font-bold px-8 py-3.5 rounded-lg transition-all duration-300 active:scale-95 cursor-pointer"
                >
                    See All Packages
                </button>
            </div>

        </section>
    );
};

export default DealsDiscounts;
