import React, { useEffect, useState } from "react";
import { X, Gift } from "lucide-react";

const OfferPopup = () => {
    const [showPopup, setShowPopup] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setShowPopup(true);
        },  30 * 1000); // 2 minutes

        return () => clearTimeout(timer);
    }, []);

    if (!showPopup) return null;

    return (
        <>
            <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 px-4">

                <div className="relative w-full max-w-md rounded-2xl bg-white p-6 text-center shadow-2xl">

                    <button
                        onClick={() => setShowPopup(false)}
                        className="absolute right-3 top-3 rounded-full bg-gray-100 p-2"
                    >
                        <X size={20} />
                    </button>

                    <div className="mb-4 flex justify-center">
                        <div className="rounded-full bg-[#fff0d5] p-4">
                            <Gift size={35} className="text-[#800d19]" />
                        </div>
                    </div>

                    <p className="text-sm font-semibold text-[#96651d]">
                        SPECIAL OFFER
                    </p>

                    <h2 className="mt-2 font-['Fraunces'] text-3xl text-[#300708]">
                        A Little Gift for You!
                    </h2>

                    <p className="mt-3 text-gray-500">
                        Enjoy ₹500 OFF on your first jewellery order.
                    </p>

                    <div className="my-5 rounded-lg border-2 border-dashed border-[#96651d] bg-[#fffaf0] p-3">
                        <p className="text-xs text-gray-500">
                            USE COUPON CODE
                        </p>

                        <p className="mt-1 text-2xl font-bold tracking-widest text-[#800d19]">
                            WELCOME500
                        </p>
                    </div>

                    <button
                        onClick={() => {
                            setShowPopup(false);
                            window.location.href = "/earrings";
                        }}
                        className="w-full rounded-full bg-[#64151a] py-3 font-semibold text-white hover:bg-[#800d19]"
                    >
                        Shop Now
                    </button>

                    <p className="mt-3 text-xs text-gray-400">
                        Terms and conditions apply.
                    </p>

                </div>
            </div>
            );
        </>
    )
}

export default OfferPopup
