
import { Search, CalendarDays, MapPin, ChevronDown } from "lucide-react";
import heroBg from "../assets/hero-bg.jpg";

const Hero = () => {
    return (
        <section
            className="relative min-h-[420px] sm:min-h-[480px] md:min-h-[500px] lg:min-h-[550px] bg-cover bg-center bg-no-repeat overflow-hidden flex items-center justify-center rounded-xl mb-12 md:mb-20 lg:mb-24"
            style={{
                backgroundImage: `url(${heroBg})`,
            }}
        >
            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/35"></div>

            {/* Hero Content */}
            <div className="relative z-10 w-full max-w-[850px] mx-auto px-4 sm:px-6 text-center py-12 sm:py-16">

                {/* Heading */}
                <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-[64px] font-extrabold leading-tight tracking-tight mb-4 sm:mb-5">
                    Explore Your Travel
                </h1>

                {/* Description */}
                <p className="text-white/90 text-sm sm:text-base font-normal leading-6 sm:leading-7 max-w-[600px] mx-auto mb-7 sm:mb-9">
                    Dolor sit amet consectetur. Nullam suspendisse vitae
                    ultricies dolor adipiscing. In et odio enim quis
                    sapien urna eu phasellus.
                </p>

                {/* Search Form */}
                <div className="bg-white/20 backdrop-blur-md border border-white/20 rounded-xl p-2 sm:p-3 shadow-xl">

                    <form
                        onSubmit={(e) => e.preventDefault()}
                        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3"
                    >

                        {/* Destination */}
                        <div className="relative">
                            <MapPin
                                size={17}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#5A5A5D]"
                            />

                            <input
                                type="text"
                                placeholder="Where go"
                                className="w-full h-12 bg-white rounded-lg pl-10 pr-3 text-sm text-[#131318] outline-none border border-transparent focus:border-[#FF5400] transition"
                            />
                        </div>

                        {/* Date */}
                        <div className="relative">
                            <CalendarDays
                                size={17}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#5A5A5D] pointer-events-none"
                            />

                            <input
                                type="date"
                                aria-label="Travel date"
                                className="w-full h-12 bg-white rounded-lg pl-10 pr-2 text-sm text-[#5A5A5D] outline-none border border-transparent focus:border-[#FF5400] transition"
                            />
                        </div>

                        {/* Travel Type */}
                        <div className="relative">
                            <select
                                defaultValue=""
                                className="w-full h-12 appearance-none bg-white rounded-lg px-4 pr-10 text-sm text-[#5A5A5D] outline-none border border-transparent focus:border-[#FF5400] transition cursor-pointer"
                            >
                                <option value="" disabled>
                                    Select Type
                                </option>

                                <option value="adventure">Adventure</option>
                                <option value="beach">Beach</option>
                                <option value="mountain">Mountain</option>
                                <option value="relaxation">Relaxation</option>
                            </select>

                            <ChevronDown
                                size={17}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#5A5A5D] pointer-events-none"
                            />
                        </div>

                        {/* Search Button */}
                        <button
                            type="submit"
                            className="w-full h-12 bg-[#FF5400] hover:bg-[#e64d00] text-white text-sm font-bold rounded-lg flex items-center justify-center gap-2 transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/30 active:scale-[0.98] cursor-pointer"
                        >
                            <Search size={18} />
                            Find Now
                        </button>

                    </form>
                </div>

            </div>
        </section>
    );
};

export default Hero;
