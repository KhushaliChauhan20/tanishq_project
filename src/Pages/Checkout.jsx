import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Lock, MapPin, ShoppingBag } from "lucide-react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Checkout = () => {
    const [cartItems, setCartItems] = useState([]);
    const [paymentMethod, setPaymentMethod] = useState("COD");

    const [address, setAddress] = useState({
        name: "",
        phone: "",
        email: "",
        pincode: "",
        city: "",
        state: "",
        fullAddress: ""
    });

    const userId = localStorage.getItem("userId");

    useEffect(() => {
        const fetchCart = async () => {
            if (!userId) return;

            try {
                const response = await fetch(
                    `http://localhost:5000/api/cart/${userId}`
                );

                const data = await response.json();

                if (response.ok) {
                    setCartItems(data.items || []);
                }
            } catch (error) {
                console.log("Cart error:", error);
            }
        };

        fetchCart();
    }, [userId]);

    const subtotal = cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    const delivery = 0;
    const total = subtotal + delivery;

    const handleChange = (e) => {
        setAddress({
            ...address,
            [e.target.name]: e.target.value
        });
    };

    const handlePlaceOrder = async (e) => {
        e.preventDefault();

        const userId = localStorage.getItem("userId");

        if (!userId) {
            alert("Please login first.");
            return;
        }

        try {
            const response = await fetch(
                `http://localhost:5000/api/orders/${userId}`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        name: address.name,
                        phone: address.phone,
                        email: address.email,
                        pincode: address.pincode,
                        city: address.city,
                        state: address.state,
                        fullAddress: address.fullAddress,
                        paymentMethod: paymentMethod
                    })
                }
            );

            const data = await response.json();

            if (response.ok) {
                toast.success('Order Placed Successfully')

                setCartItems([]);

                // Navigate to order confirmation page
                navigate("/");

            } else {
                alert(data.message || "Unable to place order.");
            }

        } catch (error) {
            console.log("Order error:", error);
            alert("Something went wrong. Please try again.");
        }
    };
    const navigate = useNavigate();

    return (
        <>
            <div className="min-h-screen bg-[#faf8f6] pt-10 pb-16 px-5 md:px-12 font-['Fraunces']">

                {/* Header */}
                <div className="max-w-7xl ms-10 mx-auto mb-10">
                    <h1 className="text-3xl md:text-4xl font-['Fraunces'] text-[#300708]">
                        Checkout
                    </h1>
                    <p className="text-gray-500 text-sm mt-2">
                        Complete your details to place your order.
                    </p>
                </div>

                <form
                    onSubmit={handlePlaceOrder}
                    className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8"
                >

                    {/* Left Section */}
                    <div className="lg:col-span-2 space-y-7">

                        {/* Contact Details */}
                        <div className="bg-white p-6 md:p-8 rounded-xl">
                            <h2 className="text-xl text-[#300708] font-semibold mb-6">
                                Contact Information
                            </h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                                <input
                                    name="name"
                                    value={address.name}
                                    onChange={handleChange}
                                    placeholder="Full Name"
                                    required
                                    className="border border-gray-200 p-3 rounded-lg outline-none focus:border-[#800d19]"
                                />

                                <input
                                    name="phone"
                                    value={address.phone}
                                    onChange={handleChange}
                                    placeholder="Mobile Number"
                                    type="tel"
                                    pattern="[0-9]{10}"
                                    required
                                    className="border border-gray-200 p-3 rounded-lg outline-none focus:border-[#800d19]"
                                />

                                <input
                                    name="email"
                                    value={address.email}
                                    onChange={handleChange}
                                    placeholder="Email Address"
                                    type="email"
                                    required
                                    className="border border-gray-200 p-3 rounded-lg outline-none focus:border-[#800d19] md:col-span-2"
                                />

                            </div>
                        </div>

                        {/* Delivery Address */}
                        <div className="bg-white p-6 md:p-8 rounded-xl">
                            <div className="flex items-center gap-3 mb-6">
                                <MapPin className="text-[#800d19]" />
                                <h2 className="text-xl text-[#300708] font-semibold">
                                    Delivery Address
                                </h2>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                                <input
                                    name="pincode"
                                    value={address.pincode}
                                    onChange={handleChange}
                                    placeholder="Pincode"
                                    required
                                    className="border border-gray-200 p-3 rounded-lg outline-none focus:border-[#800d19]"
                                />

                                <input
                                    name="city"
                                    value={address.city}
                                    onChange={handleChange}
                                    placeholder="City"
                                    required
                                    className="border border-gray-200 p-3 rounded-lg outline-none focus:border-[#800d19]"
                                />

                                <input
                                    name="state"
                                    value={address.state}
                                    onChange={handleChange}
                                    placeholder="State"
                                    required
                                    className="border border-gray-200 p-3 rounded-lg outline-none focus:border-[#800d19]"
                                />

                                <textarea
                                    name="fullAddress"
                                    value={address.fullAddress}
                                    onChange={handleChange}
                                    placeholder="House No., Street, Area, Landmark"
                                    required
                                    rows="3"
                                    className="border border-gray-200 p-3 rounded-lg outline-none focus:border-[#800d19] md:col-span-2"
                                />

                            </div>
                        </div>

                        {/* Payment Method */}
                        <div className="bg-white p-6 md:p-8 rounded-xl">
                            <h2 className="text-xl text-[#300708] font-semibold mb-6">
                                Payment Method
                            </h2>

                            <div className="space-y-4">

                                {[
                                    { id: "COD", label: "Cash on Delivery" },
                                    { id: "UPI", label: "UPI Payment" },
                                    { id: "CARD", label: "Credit / Debit Card" }
                                ].map((method) => (
                                    <label
                                        key={method.id}
                                        className={`flex items-center gap-3 border p-4 rounded-lg cursor-pointer ${paymentMethod === method.id
                                            ? "border-[#800d19] bg-[#800d19]/5"
                                            : "border-gray-200"
                                            }`}
                                    >
                                        <input
                                            type="radio"
                                            name="payment"
                                            value={method.id}
                                            checked={paymentMethod === method.id}
                                            onChange={(e) =>
                                                setPaymentMethod(e.target.value)
                                            }
                                            className="accent-[#800d19]"
                                        />

                                        <span className="text-gray-700 text-sm">
                                            {method.label}
                                        </span>
                                    </label>
                                ))}

                            </div>
                        </div>

                    </div>

                    {/* Right Section - Order Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-white p-6 rounded-xl sticky top-28">

                            <div className="flex items-center gap-3 mb-6">
                                <ShoppingBag className="text-[#800d19]" />
                                <h2 className="text-xl text-[#300708] font-semibold">
                                    Order Summary
                                </h2>
                            </div>

                            <div className="space-y-5 max-h-80 overflow-y-auto">

                                {cartItems.map((item) => (
                                    <div
                                        key={item.productId}
                                        className="flex gap-4"
                                    >
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="w-20 h-24 object-cover rounded-lg"
                                        />

                                        <div className="flex-1">
                                            <h3 className="text-sm text-[#300708] font-medium">
                                                {item.name}
                                            </h3>

                                            <p className="text-xs text-gray-500 mt-2">
                                                Quantity: {item.quantity}
                                            </p>

                                            <p className="text-sm font-semibold mt-2">
                                                ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                                            </p>
                                        </div>
                                    </div>
                                ))}

                                {cartItems.length === 0 && (
                                    <p className="text-sm text-gray-500">
                                        Your cart is empty.
                                    </p>
                                )}

                            </div>

                            <div className="border-t border-gray-200 my-6" />

                            <div className="space-y-4 text-sm">

                                <div className="flex justify-between">
                                    <span className="text-gray-500">Subtotal</span>
                                    <span>₹{subtotal.toLocaleString("en-IN")}</span>
                                </div>

                                <div className="flex justify-between">
                                    <span className="text-gray-500">Delivery</span>
                                    <span className="text-green-700">Free</span>
                                </div>

                                <div className="border-t border-gray-200 pt-4 flex justify-between text-lg font-semibold text-[#300708]">
                                    <span>Total</span>
                                    <span>₹{total.toLocaleString("en-IN")}</span>
                                </div>

                            </div>

                            <button
                                type="submit"
                                disabled={cartItems.length === 0}
                                className="w-full mt-7 bg-[#300708] text-white py-4 rounded-full hover:bg-[#800d19] transition disabled:opacity-40">
                                Place Order
                            </button>

                            <div className="flex items-center justify-center gap-2 mt-5 text-xs text-gray-500">
                                <Lock size={14} />
                                Secure Checkout
                            </div>

                            <Link
                                to="/cart"
                                className="block text-center text-sm text-[#800d19] mt-5 underline"
                            >
                                Back to Cart
                            </Link>

                        </div>
                    </div>

                </form>
            </div>
        </>
    )
}

export default Checkout
