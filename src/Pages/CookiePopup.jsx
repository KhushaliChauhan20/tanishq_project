import React, { useState,useEffect } from "react";
import Cookies from "js-cookie";
import { X } from "lucide-react";
const CookiePopup = () => {
    const [showPopup, setShowPopup] = useState(false);

    useEffect(() => {
        const consent = Cookies.get("cookieConsent");

        if (consent) return;

        const timer = setTimeout(() => {
            setShowPopup(true);
        }, 10000);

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
            <div className="absolute fixed w-full left-5 bottom-0 md:left-auto bg-white shadow-xl px-5 py-3 z-[300] ">
                <div className="flex gap-10 justify-start items-center">
                    <p className="text-xs text-gray-900 mt-2 w-185 font-sans">
                        Cookies and similar technologies allow us to enhance site navigation, provide personalized content , analyze site usage , and assist in our marketing efforts. Your privacy is important to us, and you can manage your preferences or withdraw consent anytime by clicking "Adjust My preferences".
                        <span className="text-[#800d19] font-semibold"> Read our Privacy Policy and Cookies Policy.</span>
                    </p>

                    <div className="flex gap-3 ">

                        <button
                            onClick={handleAccept}
                            className="bg-[#800d19] w-fit text-sm text-white px-5 py-2 rounded-full" >
                            Adjust My preferences
                        </button>

                        <button
                            onClick={handleReject}
                            className="border bg-[#800d19] text-sm px-6 py-2 rounded-full text-white" >
                            Reject All
                        </button>

                        <button
                            onClick={handleAccept}
                            className="bg-[#800d19] text-sm text-white px-6 py-2 rounded-full" >
                            Accept All
                        </button>

                    </div>
                    <X size={15} className="absolute right-10" onClick={() => setShowPopup(false)} />
                </div>
            </div>
        </>
    )
}

export default CookiePopup