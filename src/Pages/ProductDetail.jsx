import React, { useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import { Heart, Share2, ChevronDown, Camera } from "lucide-react";
import india from '../assets/login/india.svg'
import img1 from '../assets/products/exchange-festival-zero.webp'
import tag from '../assets/products/offers-tag.svg'

const ProductDetail = () => {


    const { state } = useLocation();
    const { id } = useParams();

    // Get selected product data
    const product = state?.product;

    const [wishlist, setWishlist] = useState(false);
    const [activeTab, setActiveTab] = useState("details");

    if (!product || product.id !== Number(id)) {
        return (
            <div className="p-10 text-center">
                Product data not available.
                Please open this product from the Earrings page.
            </div>
        );
    }

    const formatPrice = (price) =>
        price.toLocaleString("en-IN");

    return (
        <>
            <div className="w-full bg-white text-[#300708] pb-12">
                {/* BREADCRUMB */}
                <div className="px-5 md:px-12 py-5 text-sm text-gray-500">
                    Home &gt; Products &gt; {product.name}
                </div>

                {/* PRODUCT NAME */}
                <section className="text-center px-4 pb-7">

                    <h1 className="font-['Fraunces'] text-gray-700 text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-tight">
                        {product.name}
                    </h1>

                    <p className="font-semibold text-3xl mt-2">
                        ₹ {formatPrice(product.price)}
                    </p>

                    <p className="text-xs text-gray-400 mt-1">
                        Inclusive of all taxes
                    </p>

                    <div className="flex justify-center items-center gap-3 sm:gap-5 mt-4">

                        <button className="flex justify-center items-center gap-2 border rounded-full px-4 sm:px-7 py-2 border-gray-200 text-red-900 text-xs sm:text-sm">
                            <Camera size={14} />
                            Try it on
                        </button>
                        <button onClick={() => setWishlist(!wishlist)}>
                            <div className="h-fit w-fit rounded-full border border-gray-300 p-2"><Heart
                                size={16}
                                fill={wishlist ? "#b1162b" : "white"}
                                stroke="#b1162b"
                            /></div>
                        </button>

                        <button>
                            <div className="h-fit w-fit rounded-full border border-gray-300 p-2"><Share2 size={20} /></div>
                        </button>

                    </div>

                </section>

                {/* PRODUCT IMAGES */}
                <section className="w-full max-w-5xl mx-auto px-4 sm:px-6 md:px-8">

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">

                        <div className="aspect-square bg-[#f7f7f7]">
                            <img
                                src={product.img1}
                                alt={product.name}
                                className="w-full h-full object-contain p-3 sm:p-6"
                            />
                        </div>

                        <div className="aspect-square bg-[#f7f7f7]">
                            <img
                                src={product.img2 || product.img1}
                                alt={product.name}
                                className="w-full h-full object-contain p-3 sm:p-6"
                            />
                        </div>

                    </div>

                    <div className="flex flex-wrap justify-center py-5 sm:py-7 gap-3 sm:gap-5 text-sm sm:text-xl">
                        <span>✦ {product.purity} karat</span>
                        <span className="hidden sm:inline">|</span>
                        <span>✦ {product.weight} gm</span>
                    </div>

                </section>

                {/* CHECK AVAILABILITY */}
                <section className="w-full max-w-5xl mx-auto px-4 sm:px-6 md:px-8">

                    <h3 className="text-lg mb-4 text-gray-700">
                        Check Availability
                    </h3>

                    <div className="flex flex-col sm:flex-row gap-3">

                        <select className="border border-gray-200 text-gray-600 p-3 rounded-md flex-1">
                            <option>India</option>
                        </select>

                        <input
                            type="text"
                            placeholder="Enter Pincode"
                            maxLength={6}
                            className="border border-gray-200 p-3 rounded-md flex-1 outline-none"
                        />

                    </div>

                </section>

                {/* OFFER */}
                <section className="w-full max-w-5xl mx-auto px-4 sm:px-6 md:px-8 mt-6 sm:mt-7">

                    <div className="border-red-200 border bg-gradient-to-r from-[#fff0d5] to-[#fff9ec] rounded-md p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">

                        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-start sm:items-center">

                            <img src={img1} alt="" className="h-12 w-12 sm:h-15 sm:w-15 object-contain" />

                            <div>
                                <p className="text-sm sm:text-md leading-5">
                                    This product could be yours for under
                                    <span className="font-semibold"> ₹6,000!*</span>
                                </p>

                                <p className="text-xs sm:text-sm text-gray-500 mt-2">
                                    When you bring 1.98 grams of 22k gold to our store.
                                    Tap to check the exact value.
                                </p>

                                <p className="text-xs text-gray-500 mt-2">
                                    Terms and Conditions applied
                                </p>
                            </div>

                        </div>

                        <button className="bg-[#96651d] text-white rounded-full px-7 sm:px-9 py-3 text-xs w-full sm:w-auto">
                            Check Value
                        </button>

                    </div>

                </section>

                {/* OFFERS */}
                <section className="w-full max-w-5xl mx-auto px-4 sm:px-6 md:px-8 mt-7">

                    <h2 className="font-['Fraunces'] text-3xl mb-4">
                        Offers
                    </h2>

                    <div className="border-b border-gray-100 pb-5">
                        <div className="border border-gray-300 rounded-2xl w-full sm:w-fit flex gap-3 sm:gap-5 px-4 sm:px-5 py-3">
                            <img src={tag} alt="" />
                            <div>
                                <p className="text-lg leading-[23px] font-semibold">
                                    Get flat ₹500/- off
                                </p>

                                <p className="text-lg  mt-1 leading-[20px]">
                                    On your first order with Tanishq
                                </p>
                                <p className="text-gray-500 text-sm">WELCOME500</p>
                            </div>
                        </div>
                    </div>

                </section>

                {/* JEWELLERY DETAILS */}
                <section className="max-w-5xl mx-auto px-5 md:px-8 py-12">

                    <h2 className="text-center font-['Fraunces'] text-3xl mb-7">
                        Jewellery Details
                    </h2>

                    {/* TABS */}
                    <div className="flex justify-center mb-8 gap-2 sm:gap-4">

                        <button
                            onClick={() => setActiveTab("details")}
                            className={`rounded-full px-4 sm:px-8 py-3 text-xs sm:text-sm ${activeTab === "details"
                                ? "bg-[#64151a] text-white"
                                : "border border-gray-200"
                                }`}
                        >
                            Product Details
                        </button>

                        <button
                            onClick={() => setActiveTab("price")}
                            className={`rounded-full px-4 sm:px-8 py-3 text-xs sm:text-sm ${activeTab === "price"
                                ? "bg-[#64151a] text-white"
                                : "border border-gray-200"
                                }`}
                        >
                            Price Breakup
                        </button>

                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                        {/* LEFT SIDE */}
                        <div className="border border-gray-200 rounded-lg p-5">

                            {activeTab === "details" ? (

                                <div className="space-y-6">

                                    <div>
                                        <h3 className="text-xs text-gray-500 mb-4">
                                            METAL DETAILS
                                        </h3>

                                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">

                                            <div>
                                                <p className="text-gray-400 text-xs">
                                                    Purity
                                                </p>
                                                {product.purity}
                                            </div>

                                            <div>
                                                <p className="text-gray-400 text-xs">
                                                    Metal Colour
                                                </p>
                                                Yellow
                                            </div>

                                            <div>
                                                <p className="text-gray-400 text-xs">
                                                    Gross Weight
                                                </p>
                                                {product.weight} gm
                                            </div>

                                        </div>
                                    </div>

                                    <hr />

                                    <div>
                                        <h3 className="text-xs text-gray-500 mb-3">
                                            GENERAL DETAILS
                                        </h3>

                                        <div className="flex justify-between text-sm">
                                            <span>Metal</span>
                                            <span>{product.metal}</span>
                                        </div>
                                    </div>

                                    <hr />

                                    <div>
                                        <h3 className="text-xs text-gray-500 mb-3">
                                            DESCRIPTION
                                        </h3>

                                        <p className="text-sm text-gray-600 leading-6">
                                            {product.description}
                                        </p>
                                    </div>

                                </div>

                            ) : (

                                <div className="space-y-5 text-sm">

                                    <div className="flex justify-between">
                                        <span>Product Price</span>
                                        <span>₹ {formatPrice(product.price)}</span>
                                    </div>

                                    <p className="text-xs text-gray-400">
                                        Actual price breakup can be connected to your product data.
                                    </p>

                                </div>

                            )}

                        </div>

                        {/* RIGHT SIDE IMAGE */}
                        <div className="bg-[#f7f7f7] rounded-lg relative min-h-64">

                            <img
                                src={product.img1}
                                alt={product.name}
                                className="w-full h-full max-h-80 object-contain p-8"
                            />

                            <div className="absolute bottom-0 left-0 right-0 bg-white/90 text-center p-3 text-xs text-gray-500">
                                Quality checked jewellery.
                            </div>

                        </div>

                    </div>

                </section>

            </div>

        </>
    )
}

export default ProductDetail
