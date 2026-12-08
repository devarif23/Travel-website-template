
const destinations = [
    {
        name: "Maldives",
        image: "/src/assets/destinations/Rectangle 5.jpg",
        className: "col-span-1 md:col-span-3",
    },
    {
        name: "Indonesia",
        image: "/src/assets/destinations/Rectangle 8.jpg",
        className: "col-span-1 md:col-span-3",
    },
    {
        name: "Srilanka",
        image: "/src/assets/destinations/Rectangle 6.jpg",
        className: "col-span-1 md:col-span-2",
    },
    {
        name: "North America",
        image: "/src/assets/destinations/Rectangle 7.jpg",
        className: "col-span-1 md:col-span-3",
    },
    {
        name: "Kashmir",
        image: "/src/assets/destinations/Rectangle 9.jpg",
        className: "col-span-1 md:col-span-1",
    },
    {
        name: "Bangladesh",
      
        image: "/src/assets/destinations/Rectangle 11.jpg",
        className: "col-span-1 md:col-span-3",
    },
    {
        name: "Bandarban",
        image: "/src/assets/destinations/Rectangle 10.jpg",
        className: "col-span-1 md:col-span-3",
    },
];

const Destination = () => {
    return (
        <section className="max-w-[1170px] mx-auto px-4 py-16 md:py-20">

            {/* Section Heading */}
            <div className="text-center mb-9 md:mb-12">

                <h2 className="text-[#131318] text-3xl md:text-4xl font-extrabold mb-4">
                    Choose Your Destination
                </h2>

                <p className="max-w-[650px] mx-auto text-[#5A5A5D] text-sm md:text-base font-normal leading-7">
                    Dolor sit amet consectetur. Diam volutpat neque habitasse
                    pharetra odio sit massa. Sodales dictumst nec nibh pellentesque.
                </p>

            </div>

            {/* Destination Grid */}
            <div className="grid grid-cols-1 md:grid-cols-6 gap-4">

                {destinations.map((destination) => (
                    <div
                        key={destination.name}
                        className={`relative group h-[220px] sm:h-[250px] md:h-[286px] overflow-hidden rounded-xl cursor-pointer ${destination.className}`}
                    >

                        {/* Destination Image */}
                        <img
                            src={destination.image}
                            alt={destination.name}
                            loading="lazy"
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />

                        {/* Dark Overlay */}
                        <div className="absolute inset-0 bg-black/25 group-hover:bg-black/40 transition-colors duration-300"></div>

                        {/* Destination Name */}
                        <div className="absolute inset-0 flex items-center justify-center">

                            <h3 className="text-white text-xl md:text-2xl font-extrabold drop-shadow-lg">
                                {destination.name}
                            </h3>

                        </div>

                    </div>
                ))}

            </div>

        </section>
    );
};

export default Destination;
