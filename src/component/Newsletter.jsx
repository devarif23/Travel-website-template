
import { useState } from "react";
import newsletterImage from "../assets/Newsletter.jpg";

const Newsletter = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(formData);
    };

    return (
        <section className="max-w-[1170px] mx-auto px-4 py-16 md:py-20">

            <div className="grid grid-cols-1 md:grid-cols-[0.8fr_1.2fr] gap-5">

                {/* Newsletter Form */}
                <div className="border border-[#FF5400] rounded-xl p-6 sm:p-8 flex flex-col justify-center">

                    {/* Heading */}
                    <h2 className="text-[#131318] text-2xl font-extrabold mb-3">
                        Newsletter
                    </h2>

                    {/* Description */}
                    <p className="text-[#5A5A5D] text-sm leading-6 mb-6">
                        Get your daily dose of travel news & tips.
                        Sign up today!
                    </p>

                    <div className="border-t border-gray-200 mb-5"></div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-4">

                        <input
                            type="text"
                            placeholder="Enter your name"
                            value={formData.name}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    name: e.target.value,
                                })
                            }
                            required
                            className="w-full h-12 px-4 bg-[#F3F3F3] rounded-lg text-sm text-[#131318] placeholder:text-gray-400 outline-none border border-transparent focus:border-[#FF5400] transition-all"
                        />

                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    email: e.target.value,
                                })
                            }
                            required
                            className="w-full h-12 px-4 bg-[#F3F3F3] rounded-lg text-sm text-[#131318] placeholder:text-gray-400 outline-none border border-transparent focus:border-[#FF5400] transition-all"
                        />

                        <button
                            type="submit"
                            className="w-full h-12 bg-[#FF5400] hover:bg-[#e64d00] text-white text-base font-bold rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/20 active:scale-[0.98] cursor-pointer"
                        >
                            Subscribe
                        </button>

                    </form>

                </div>

                {/* Travel Image */}
                <div className="relative min-h-[250px] sm:min-h-[320px] md:min-h-[350px] overflow-hidden rounded-xl group">

                    <img
                        src={newsletterImage}
                        alt="Beautiful mountain travel destination"
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    {/* Discount Badge */}
                    <div className="absolute bottom-8 right-2 sm:right-5 bg-[#FF5400] text-white rounded-xl px-6 sm:px-8 py-4 sm:py-5 shadow-xl rotate-[-15deg]">

                        <p className="text-sm sm:text-base text-center font-medium mb-1">
                            Travel.com
                        </p>

                        <h3 className="text-xl sm:text-2xl font-extrabold whitespace-nowrap">
                            Save up to 70%
                        </h3>

                    </div>

                </div>

            </div>

        </section>
    );
};

export default Newsletter;
