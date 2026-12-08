
import { ArrowRight } from "lucide-react";

const PopularTours = () => {
    return (
        <section className="max-w-[1170px] mx-auto px-4 py-16 md:py-20">

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 items-center">

                {/* Left Content */}
                <div className="space-y-6">

                    {/* Heading */}
                    <h2 className="text-[#131318] text-3xl md:text-4xl font-extrabold leading-tight">
                        Our Popular Tours
                    </h2>

                    {/* Description */}
                    <p className="text-[#5A5A5D] text-base font-normal leading-7">
                        Dolor sit amet consectetur. Diam volutpat neque habitasse
                        pharetra odio sit massa. Sodales dictumst nec nibh
                        pellentesque.
                    </p>

                    {/* Tour Features */}
                    <ul className="space-y-4 pl-5 list-disc marker:text-[#5A5A5D]">

                        <li className="text-[#5A5A5D] text-base leading-7">
                            Tempus euismod lacus mauris dignissim quis in
                            ultrices. Magna nullam odio neque diam. Sociis erat at.
                        </li>

                        <li className="text-[#5A5A5D] text-base leading-7">
                            Adipiscing ornare pellentesque mauris volutpat
                            tortor vitae platea porta lacus. Lectus suspendisse nullam.
                        </li>

                        <li className="text-[#5A5A5D] text-base leading-7">
                            Accumsan eget et turpis praesent lorem egestas
                            enim elit bibendum. Risus at in.
                        </li>

                    </ul>

                    {/* Bottom Description */}
                    <p className="text-[#5A5A5D] text-base font-normal leading-7">
                        Amet consectetur. Vulputate commodo felis molestie
                        risus ornare nulla amet et. Libero commodo sagittis
                        adipiscing quis. Habitant adipiscing risus natoque
                        aliquet. Id bibendum nunc senectus semper tincidunt.
                    </p>

                    {/* Read More Button */}
                    <button
                        type="button"
                        className="inline-flex items-center gap-2 bg-[#FF5400] hover:bg-[#e64d00] text-white text-base font-bold px-7 py-3.5 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/20 active:scale-95"
                    >
                        Read More
                        <ArrowRight size={18} />
                    </button>

                </div>

                {/* Right Image */}
                <div className="w-full h-[350px] md:h-[450px] lg:h-[500px] overflow-hidden rounded-2xl">
                    <img
                        src="/src/assets/popular-tour.jpg"
                        alt="Beautiful mountain travel destination"
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                </div>

            </div>

        </section>
    );
};

export default PopularTours;
