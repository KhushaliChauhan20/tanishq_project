import React, { useEffect, useState } from "react";
import { Heart, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";

const Wishlist = () => {
    const [wishlist, setWishlist] = useState([]);

    // Load wishlist from localStorage
    useEffect(() => {
        const savedWishlist = JSON.parse(
            localStorage.getItem("wishlist") || "[]"
        );

        setWishlist(savedWishlist);
    }, []);

    // Remove product
    const removeWishlist = (productId) => {
        const updatedWishlist = wishlist.filter(
            (product) => product.productId !== productId
        );

        setWishlist(updatedWishlist);

        localStorage.setItem(
            "wishlist",
            JSON.stringify(updatedWishlist)
        );
    };


    const moveToCart = async (product) => {
        const userId = localStorage.getItem("userId");

        if (!userId) {
            alert("Please login first!");
            return;
        }

        try {
            const response = await fetch(
                `http://localhost:5000/api/cart/${userId}`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        product: {
                            productId: product.productId,
                            name: product.name,
                            price: product.price,
                            image: product.image
                        },
                        quantity: 1
                    })
                }
            );

            const data = await response.json();

            if (response.ok) {
                removeWishlist(product.productId);

                window.dispatchEvent(new Event("cartUpdated"));

                alert("Product added to cart successfully!");
            } else {
                alert(data.message || "Unable to add product to cart.");
            }

        } catch (error) {
            console.log("Add to cart error:", error);
            alert("Unable to connect to server.");
        }
    };


    return (
        <div className="px-5 md:px-12 lg:px-[6.5%] py-10 text-[#300708]">

            <h1 className="font-['Fraunces'] text-3xl md:text-4xl mb-2">
                My Wishlist
            </h1>

            <p className="text-gray-500 mb-8">
                {wishlist.length} saved products
            </p>

            {wishlist.length === 0 ? (
                <div className="text-center py-20">

                    <Heart size={55} className="mx-auto mb-5 text-gray-300" />

                    <h2 className="text-2xl font-medium mb-3">
                        Your Wishlist is Empty
                    </h2>

                    <p className="text-gray-500 mb-6">
                        Save your favourite jewellery here.
                    </p>

                    <Link
                        to="/earrings"
                        className="inline-block bg-[#300708] text-white px-7 py-3 rounded-full"
                    >
                        Explore Jewellery
                    </Link>

                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">

                    {wishlist.map((product) => (

                        <div key={product.productId} className="relative">

                            <div className="aspect-square bg-gray-100 rounded-xl overflow-hidden">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            <button
                                onClick={() => removeWishlist(product.productId)}
                                className="absolute top-3 right-3 bg-white rounded-full p-2 shadow"
                            >
                                <Heart size={22} fill="red" stroke="red" />
                            </button>

                            <h3 className="font-['Fraunces'] text-lg mt-3">
                                {product.name}
                            </h3>

                            <p className="text-lg mt-2">
                                ₹ {Number(product.price).toLocaleString("en-IN")}
                            </p>
                            <button
                                onClick={() => moveToCart(product)}
                                className="bg-red-900 text-white rounded-full px-5 py-2"
                            >
                                Add to cart
                            </button>
                        </div>

                    ))}

                </div>
            )}
        </div>
    );
};

export default Wishlist;