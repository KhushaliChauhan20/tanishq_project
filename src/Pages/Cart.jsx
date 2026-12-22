
import React, { useEffect, useState } from "react";
import { Trash2, ShoppingBag, MapPin, X } from "lucide-react";
import banner from '../assets/products/cart-neu-coin-banner.webp'
import india from '../assets/login/india.svg'
import purity from '../assets/products/cart-purity.svg'
import delivery from '../assets/products/cart-delivery.svg'
import payment from '../assets/products/cart-payment.svg'
import encircle from '../assets/products/encircle-points.svg'
import neu from '../assets/products/neucoins.webp'

const API_URL = "http://localhost:5000/api/cart";

function Cart() {

    const handleQuantityChange = async (productId, newQuantity) => {
        const userId = localStorage.getItem("userId");

        if (newQuantity < 1) return;

        try {
            const response = await fetch(
                `http://localhost:5000/api/cart/${userId}/${productId}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        quantity: newQuantity
                    })
                }
            );

            const data = await response.json();

            if (response.ok) {
                fetchCart();

                window.dispatchEvent(new Event("cartUpdated"));
            } else {
                console.log(data.message);
            }

        } catch (error) {
            console.log("Quantity update error:", error);
        }
    };

    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");

    const userId = localStorage.getItem("userId");

    // GET USER CART
    const fetchCart = async () => {

        if (!userId) {
            setMessage("Please login to view your cart.");
            setLoading(false);
            return;
        }

        try {

            const response = await fetch(`${API_URL}/${userId}`);
            const data = await response.json();

            if (response.ok) {
                setCartItems(data.items || []);
                window.dispatchEvent(new Event("cartUpdated"));

                // Refresh cart products
                fetchCart();

            } else {
                setMessage(data.message);
            }

        } catch (error) {
            console.log(error);
            setMessage("Unable to load cart.");
        }

        setLoading(false);
    };

    useEffect(() => {
        fetchCart();
    }, []);

    // REMOVE PRODUCT
    const removeProduct = async (productId) => {

        try {

            const response = await fetch(
                `${API_URL}/${userId}/${productId}`,
                {
                    method: "DELETE"
                }
            );

            const data = await response.json();

            if (response.ok) {
                setCartItems(data.cart.items);
            }

        } catch (error) {
            console.log(error);
        }
    };

    // TOTAL PRICE
    const totalPrice = cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    if (loading) {
        return <div className="p-10 text-center">Loading cart...</div>;
    }


    return (
        <div className="min-h-screen bg-white pb-28 pt-24 mt-20 lg:mt-0">

            <div className="mx-auto grid w-6xl grid-cols-1 gap-6 px-4 lg:grid-cols-[2fr_0.9fr]">

                {/* LEFT SECTION */}
                <div>

                    {/* Delivery Details */}
                    <h2 className="mb-3 text-lg font-medium font-['IBM_Plex_Sans']">
                        Delivery Details
                    </h2>

                    <div className="mb-10 flex gap-1 lg:gap-3 flex-row">

                        <select className="h-12 rounded-lg border border-gray-300 px-4 w-fit lg:w-1/3 text-gray-600">
                            <option className="text-gray-900"> India</option>
                        </select>

                        <div className="relative flex justify-center items-center border rounded-lg border-gray-300 lg:w-full w-43 gap-0 overflow-hidden">
                            <div className="absolute left-0 rounded-2xl h-full lg:w-10 w-5 flex items-center lg:px-2" ><MapPin fill="gray" color="white" strokeWidth={2}  /></div>
                            <input
                                type="text"
                                placeholder="Enter Pincode"
                                className="absolute lg:h-12 lg:w-full w-37 lg:left-10  right-0 flex-1 outline-none focus:border-[#800d19] lg:bg-gradient-to-l from-[#FCEEF1] to-transparent"
                            /></div>

                        <button className="text-sm font-medium text-[#64151a]">
                            Check
                        </button>

                    </div>

                    {/* Cart Products */}
                    <div className="space-y-4 w-75 lg:w-full">

                        {cartItems.map((item) => (

                            <div
                                key={item.productId}
                                className="rounded-lg border border-gray-200 p-3 shadow-sm"
                            >

                                <div className="flex gap-4">

                                    {/* Product Image */}
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="h-24 w-24 rounded-lg object-cover"
                                    />

                                    {/* Product Information */}
                                    <div className="flex flex-1 flex-col justify-between">

                                        <div className="flex justify-between gap-2">

                                            <div>
                                                <p className="font-medium">
                                                    ₹ {item.price.toLocaleString("en-IN")}
                                                </p>

                                                <p className="text-sm text-gray-700 font-['IBM_Plex_Sans']">
                                                    {item.name}
                                                </p>

                                                <p className="mt-1 text-xs text-gray-400">
                                                    Weight: 2.003 g
                                                </p>
                                            </div>

                                            {/* Remove */}
                                            <button
                                                onClick={() =>
                                                    handleRemove(item.productId)
                                                }
                                                className="text-gray-500 hover:text-red-700  h-fit p-1 rounded-full bg-gray-100"
                                            >
                                                <X size={15} color="black" strokeWidth={3} />
                                            </button>

                                        </div>

                                        {/* Quantity */}
                                        <div className="mt-3 flex items-center gap-3">

                                            <span className="text-xs text-gray-500">
                                                Qty:
                                            </span>

                                            <div className="flex items-center gap-3 rounded border px-2 border-gray-400 text-gray-600">

                                                <button
                                                    disabled={item.quantity <= 1}
                                                    onClick={() =>
                                                        handleQuantityChange(
                                                            item.productId,
                                                            item.quantity - 1
                                                        )
                                                    }
                                                    className="disabled:opacity-30"
                                                >
                                                    −
                                                </button>

                                                <span className="text-sm">
                                                    {item.quantity}
                                                </span>

                                                <button
                                                    onClick={() =>
                                                        handleQuantityChange(
                                                            item.productId,
                                                            item.quantity + 1
                                                        )
                                                    }
                                                >
                                                    +
                                                </button>

                                            </div>

                                        </div>

                                    </div>

                                </div>

                            </div>

                        ))}

                        {cartItems.length === 0 && (
                            <p className="py-10 text-center text-gray-500">
                                Your cart is empty.
                            </p>
                        )}

                    </div>

                    {/* Assurance Cards */}
                    <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">

                        {[
                            { txt: "Purity Guaranteed", img: purity, subtxt: "on every online purchases" },
                            { txt: "Secure Delivery", img: delivery, subtxt: "by our trusted partners" },
                            { txt: "Easy & Secure Payments", img: payment, subtxt: "backed by the trust of TATA" }
                        ].map((text) => (
                            <div key={text.txt} className="flex min-h-16 items-center justify-start rounded border border-[#a8797b] px-1 py-4 text-center gap-2">
                                <img src={text.img} alt="" className="h-10 w-10" />
                                <div className="text-[15px]">
                                    <div className="text-start font-['IBM_Plex_Sans']">{text.txt} </div>
                                    <div className="text-gray-500 text-xs font-['IBM_Plex_Sans']">{text.subtxt}</div>
                                </div>

                            </div>

                        ))}

                    </div>

                </div>

                {/* RIGHT SECTION */}
                <div className="space-y-5">

                    {/* Login Rewards */}
                    <div className="rounded-lg bg-[#fff7e9]  text-center shadow-xl">

                        <div className="font-semibold text-[#64151a] relative">
                            <img src={banner} alt="" className="w-full h-full object-cover" />

                            <div className="absolute top-5 right-0">
                                <p className="underline text-red-900">Login/Sign Up</p>
                                <p className="mt-2 text-sm w-40 text-black ">
                                    To Unlock Exclusive Rewards With
                                </p>
                                <div className="bg-[#ffe49980] h-7 flex text-black">
                                    <div className="text-[12px] flex justify-center items-center font-thin font-['IBM_Plex_Sans']"><img src={encircle} alt="" className="h-3 w-3" />Encircle Points &</div>
                                    <div className="text-[12px] flex justify-center items-center font-thin font-['IBM_Plex_Sans']"><img src={neu} alt="" className="h-3 w-3" />Neucoins</div>
                                </div>
                            </div>
                        </div>

                    </div>

                    {/* Order Summary */}
                    <h2 className="mb-5 font-medium">
                        Order Summary
                    </h2>
                    <div className="rounded-lg border border-gray-200 ">
                        <div className="h-full w-full bg-gray-100 p-2">
                            <div className=" rounded-lg p-3 text-lg bg-white border border-gray-300 font-['IBM_Plex_Sans']">
                                Apply Coupon code / Promo Code
                            </div>
                        </div>
                        <div className="p-4">
                            <div className="space-y-4 text-sm">

                                <div className="flex justify-between font-['IBM_Plex_Sans'] font-semibold text-[#3e3e3e]">
                                    <span>Sub Total</span>
                                    <span>
                                        ₹ {cartItems.reduce(
                                            (total, item) =>
                                                total + item.price * item.quantity,
                                            0
                                        ).toLocaleString("en-IN")}
                                    </span>
                                </div>

                                <div className="flex justify-between font-['IBM_Plex_Sans'] font-semibold text-[#3e3e3e]">
                                    <span>Product Discount</span>
                                    <span>- ₹ 0</span>
                                </div>

                                <div className="flex justify-between font-semibold text-[#3e3e3e] font-['IBM_Plex_Sans']">
                                    <span>Delivery Charge</span>
                                    <span className="text-green-600">FREE</span>
                                </div>

                                <hr />

                                <div className="flex justify-between font-semibold font-['IBM_Plex_Sans']">
                                    <span>TOTAL (Incl of all Taxes.)</span>
                                    <span>
                                        ₹ {cartItems.reduce(
                                            (total, item) =>
                                                total + item.price * item.quantity,
                                            0
                                        ).toLocaleString("en-IN")}
                                    </span>
                                </div>

                            </div>
                        </div>

                    </div>

                </div>

            </div>

            {/* FIXED BOTTOM BAR */}
            <div className="fixed bottom-0 left-0 z-10 w-full  bg-white px-4 py-4 shadow-[0_-10px_15px_-3px_rgba(0,0,0,0.1)]">

                <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">

                    <div className="flex">
                        <p className=" text-gray-500 flex">
                            <span className="text-2xl text-black">Total&nbsp;</span> <span className="text-md flex items-end"> ({cartItems.length} item(s)) <span className="text-black font-bold text-2xl ">:&nbsp;</span></span>
                        </p>

                        <p className="text-2xl">
                            ₹ {cartItems.reduce(
                                (total, item) =>
                                    total + item.price * item.quantity,
                                0
                            ).toLocaleString("en-IN")}
                        </p>
                    </div>

                    <button
                        className="rounded-full bg-[#800d19] px-10 py-3 text-sm font-semibold text-white hover:bg-[#64151a] sm:px-20 font-['IBM_Plex_Sans']"
                    >
                        Proceed to Checkout
                    </button>

                </div>

            </div>

        </div>
    );
}

export default Cart;
