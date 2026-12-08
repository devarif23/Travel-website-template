
import { Check } from "lucide-react";

const PerfectPlace = () => {
    return (
        <section className="max-w-[1170px] mx-auto px-4 py-16 md:py-20">

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 items-center">

                {/* Left Content */}
                <div className="space-y-5">

                    <h2 className="text-[#131318] text-3xl md:text-4xl font-extrabold leading-tight">
                        A Simple Perfect Place
                        <br className="hidden md:block" />
                        To Get Lost
                    </h2>

                    <p className="text-[#5A5A5D] text-sm md:text-base leading-7">
                        Amet consectetur. Vulputate commodo felis molestie
                        risus ornare nulla amet et. Libero commodo sagittis
                        adipiscing quis.
                    </p>

                    {/* Features List */}
                    <ul className="space-y-4">

                        <li className="flex items-start gap-3 text-[#131318] text-sm md:text-base font-bold leading-7">
                            <Check
                                size={20}
                                className="text-[#FF5400] shrink-0 mt-1"
                            />
                            <span>
                                Adipiscing ornare pellentesque mauris volutpat
                                tortor vitae platea porta lacus. Lectus
                                suspendisse nullam.
                            </span>
                        </li>

                        <li className="flex items-start gap-3 text-[#131318] text-sm md:text-base font-bold leading-7">
                            <Check
                                size={20}
                                className="text-[#FF5400] shrink-0 mt-1"
                            />
                            <span>
                                Adipiscing ornare pellentesque mauris volutpat
                                tortor vitae platea porta lacus. Lectus
                                suspendisse nullam.
                            </span>
                        </li>

                    </ul>

                    {/* See More Button */}
                    <button
                        type="button"
                        className="inline-flex items-center justify-center bg-[#FF5400] hover:bg-[#e64d00] text-white text-base font-bold px-8 py-3.5 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/20 active:scale-95 cursor-pointer"
                    >
                        See More
                    </button>

                </div>

                {/* Right YouTube Video */}
                <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-black shadow-lg">

                    <iframe
                        className="absolute inset-0 w-full h-full"
                        src="https://www.youtube.com/embed/zEsNw38DH3w?start=5&rel=0"
                        title="Watch Our Mountain in Bangladesh"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                    ></iframe>

                </div>

            </div>

        </section>
    );
};

export default PerfectPlace;
