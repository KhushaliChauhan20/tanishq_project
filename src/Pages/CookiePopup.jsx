import React, { useState, useEffect } from "react";
import Cookies from "js-cookie";
import { X } from "lucide-react";
const CookiePopup = () => {
    const [showPopup, setShowPopup] = useState(false);

    useEffect(() => {
        const consent = Cookies.get("cookieConsent");

        if (consent) return;

        const timer = setTimeout(() => {
            setShowPopup(true);
        }, 5000);

        return () => clearTimeout(timer);

    }, []);

    const handleAccept = () => {
        Cookies.set("cookieConsent", "accepted", {
            expires: 365,
            path: "/",
            sameSite: "Lax"
        });

        setShowPopup(false);
    };

    const handleReject = () => {
        Cookies.set("cookieConsent", "rejected", {
            expires: 365,
            path: "/",
            sameSite: "Lax"
        });

        setShowPopup(false);
    };

    if (!showPopup) return null;


    return (
        <>

            <div className="fixed bottom-0 left-0 w-full bg-white shadow-2xl px-5 py-5 z-[300]">

                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-5 lg:gap-8 justify-between items-start lg:items-center">

                    {/* Cookie Information */}
                    <div className="flex-1">
                        <p className="text-xs md:text-sm text-gray-800 leading-relaxed font-sans">
                            Cookies and similar technologies allow us to enhance site navigation,
                            provide personalized content, analyze site usage, and assist in our
                            marketing efforts. Your privacy is important to us, and you can manage
                            your preferences or withdraw consent anytime by clicking
                            "Adjust My Preferences".

                            <span className="text-[#800d19] font-semibold cursor-pointer">
                                {" "}Read our Privacy Policy and Cookies Policy.
                            </span>
                        </p>
                    </div>

                    {/* Buttons */}
                    <div className="flex flex-wrap gap-3 items-center">

                        <button
                            onClick={handleAccept}
                            className="border border-[#800d19] text-[#800d19] text-xs md:text-sm px-4 py-2 rounded-full hover:bg-[#f8eeee] transition"
                        >
                            Adjust My Preferences
                        </button>

                        <button
                            onClick={handleReject}
                            className="border border-[#800d19] text-[#800d19] text-xs md:text-sm px-5 py-2 rounded-full hover:bg-[#f8eeee] transition"
                        >
                            Reject All
                        </button>

                        <button
                            onClick={handleAccept}
                            className="bg-[#800d19] text-white text-xs md:text-sm px-5 py-2 rounded-full hover:bg-[#300708] transition"
                        >
                            Accept All
                        </button>

                    </div>

                    {/* Close Button */}
                    <button
                        onClick={() => setShowPopup(false)}
                        className="absolute top-3 right-4 text-gray-600 hover:text-[#800d19]"
                    >
                        <X size={18} />
                    </button>

                </div>
            </div>

        </>
    )
}

export default CookiePopup