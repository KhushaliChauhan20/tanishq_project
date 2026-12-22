import React, { useEffect, useState } from "react";
import { Heart, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";

const API_URL = "http://localhost:5000/api/wishlist";

const userId = localStorage.getItem("userId");



const Wishlist = () => {
    const [wishlist, setWishlist] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch wishlist from MongoDB
    const fetchWishlist = async () => {
        try {
            const response = await fetch(`${API_URL}/${userId}`);
            const data = await response.json();

            setWishlist(data.products || []);
        } catch (error) {
            console.error("Error fetching wishlist:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchWishlist();
    }, []);

    // Remove product from wishlist
    const removeWishlist = async (productId) => {
        try {
            const response = await fetch(
                `${API_URL}/${userId}/${productId}`,
                {
                    method: "DELETE"
                }
            );

            if (!response.ok) {
                throw new Error("Unable to remove product");
            }

            const data = await response.json();
            setWishlist(data.wishlist.products);

        } catch (error) {
            console.error("Remove wishlist error:", error);
        }
    };

    if (loading) {
        return <div className="p-10 text-center">Loading wishlist...</div>;
    }
    return (
        <>
            <div className="px-5 md:px-12 lg:px-[6.5%] py-10 text-[#300708]">

                <h1 className="font-['Fraunces'] text-3xl md:text-4xl mb-2">
                    My Wishlist
                </h1>

                <p className="text-gray-500 mb-8">
                    {wishlist.length} saved products
                </p>

                {wishlist.length === 0 ? (

                    <div className="text-center py-20">
                        <Heart
                            size={55}
                            className="mx-auto mb-5 text-gray-300"
                        />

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
                                    <Heart
                                        size={22}
                                        fill="red"
                                        stroke="red"
                                    />
                                </button>

                                <h3 className="font-['Fraunces'] text-lg mt-3">
                                    {product.name}
                                </h3>

                                <p className="text-lg mt-2">
                                    ₹ {product.price.toLocaleString("en-IN")}
                                </p>

                                <p className="text-sm text-gray-500 mt-1">
                                    {product.category}
                                </p>

                                <button
                                    onClick={() => removeWishlist(product.productId)}
                                    className="flex items-center gap-2 text-sm text-red-700 mt-3"
                                >
                                    <Trash2 size={16} />
                                    Remove from Wishlist
                                </button>

                            </div>

                        ))}

                    </div>

                )}
            </div>

        </>
    )
}

export default Wishlist
