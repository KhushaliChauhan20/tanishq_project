import React, { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import { Link } from "react-router-dom";

const API_URL = "http://localhost:5000/api/wishlist";


const Wishlist = () => {
    const [wishlist, setWishlist] = useState([]);
    const [loading, setLoading] = useState(true);

    const userId = localStorage.getItem("userId");

    // GET WISHLIST FROM MONGODB
    useEffect(() => {
        const fetchWishlist = async () => {
            if (!userId) {
                setLoading(false);
                return;
            }

            try {
                const response = await fetch(`${API_URL}/${userId}`);
                const data = await response.json();

                if (response.ok) {
                    setWishlist(data.wishlist.products || []);
                }
            } catch (error) {
                console.log("Wishlist fetch error:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchWishlist();
    }, [userId]);

    // REMOVE PRODUCT FROM MONGODB
    const removeWishlist = async (productId) => {
        try {
            const response = await fetch(
                `${API_URL}/${userId}/${productId}`,
                {
                    method: "DELETE"
                }
            );

            const data = await response.json();

            if (response.ok) {
                setWishlist(data.wishlist.products || []);
            } else {
                alert(data.message);
            }
        } catch (error) {
            console.log("Remove wishlist error:", error);
        }
    };

    // MOVE PRODUCT TO CART
    const moveToCart = async (product) => {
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
                await removeWishlist(product.productId);
                alert("Product added to cart!");
            } else {
                alert(data.message || "Unable to add product to cart");
            }

        } catch (error) {
            console.log("Cart error:", error);
            alert("Unable to connect to server");
        }
    };

    if (loading) {
        return <div className="p-10 text-center">Loading wishlist...</div>;
    }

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