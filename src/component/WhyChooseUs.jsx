

const features = [
    {
        id: 1,
        title: "Handpicked Hotels",
        description:
            "Amet consectetur. Vulputate commodo felis molestie risus ornare nulla amet et. Libero commodo sagittis adipiscing quis. Habitant adipiscing risus natoque aliquet.",
        image: "/src/assets/hotel.svg",
        bgColor: "bg-[#FFFBF7]",
        borderColor: "border-[#FBE8D8]",
    },
    {
        id: 2,
        title: "World Class Service",
        description:
            "Amet consectetur. Vulputate commodo felis molestie risus ornare nulla amet et. Libero commodo sagittis adipiscing quis. Habitant adipiscing risus natoque aliquet.",
        image: "/src/assets/map.svg",
        bgColor: "bg-[#F0FAF8]",
        borderColor: "border-[#DDF3F0]",
    },
    {
        id: 3,
        title: "Best Price Guarantee",
        description:
            "Amet consectetur. Vulputate commodo felis molestie risus ornare nulla amet et. Libero commodo sagittis adipiscing quis. Habitant adipiscing risus natoque aliquet.",
        image: "/src/assets/price-tag 1.svg",
        bgColor: "bg-[#FEF6F6]",
        borderColor: "border-[#F6DDE2]",
    },
];

const WhyChooseUs = () => {
    return (
        <section className="max-w-292.5 mx-auto px-4 py-16 md:py-20">

            {/* Section Heading */}
            <div className="text-center max-w-162.5 mx-auto mb-10 md:mb-12">

                <h2 className="text-[#131318] text-3xl md:text-4xl font-extrabold mb-4">
                    Why Choose Us
                </h2>

                <p className="text-[#5A5A5D] text-sm md:text-base font-normal leading-7">
                    Dolor sit amet consectetur. Diam volutpat neque habitasse
                    pharetra odio sit massa. Sodales dictumst nec nibh pellentesque.
                </p>

            </div>

            {/* Feature Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">

                {features.map((feature) => {
                    // const Icon = feature.icon;

                    return (
                        <div
                            key={feature.id}
                            className={`${feature.bgColor} border ${feature.borderColor} rounded-2xl p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg`}
                        >

                            {/* Icon */}
                            <div className={`w-10 h-10 flex items-center justify-center rounded-xl   mb-5 ${feature.iconColor}`}>
                                <img src={feature.image} alt={feature.title} className="w-full h-full object-contain" />
                            </div>

                            {/* Title */}
                            <h3 className="text-[#131318] text-xl font-extrabold mb-3">
                                {feature.title}
                            </h3>

                            {/* Description */}
                            <p className="text-[#5A5A5D] text-sm md:text-base font-normal leading-7">
                                {feature.description}
                            </p>

                        </div>
                    );
                })}

            </div>

        </section>
    );
};

export default WhyChooseUs;
