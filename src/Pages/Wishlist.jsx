import React, { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css"


const API_URL = "http://localhost:5000/api/wishlist";


const Wishlist = () => {
    const [wishlist, setWishlist] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedProducts, setSelectedProducts] = useState([]);
    const [multipleSelects, setmultipleSelects] = useState(false);
    const [buttons, setbuttons] = useState(true)
    const userId = localStorage.getItem("userId");

    // SELECT OR DESELECT PRODUCT
    const handleSelectProduct = (productId) => {
        setSelectedProducts((prev) =>
            prev.includes(productId)
                ? prev.filter((id) => id !== productId)
                : [...prev, productId]
        );
    };

    // SELECT ALL PRODUCTS
    const handleSelectAll = () => {
        if (selectedProducts.length === wishlist.length) {
            setSelectedProducts([]);
        } else {
            setSelectedProducts(wishlist.map((item) => item.productId));
        }
    };
    const addSelectedToCart = async () => {
        if (selectedProducts.length === 0) {
            toast.warning("Please select products first!");
            return;
        }

        if (!userId) {
            toast.warning("Please login first!");
            return;
        }

        let addedIds = [];

        try {
            const products = wishlist.filter((item) =>
                selectedProducts.includes(item.productId)
            );

            for (const product of products) {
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
                    // Remove successfully added product from wishlist
                    const deleteResponse = await fetch(
                        `${API_URL}/${userId}/${product.productId}`,
                        { method: "DELETE" }
                    );

                    if (deleteResponse.ok) {
                        addedIds.push(product.productId);
                    }
                } else {
                    console.log(data.message);
                }
            }

            setWishlist((prev) =>
                prev.filter((item) => !addedIds.includes(item.productId))
            );

            setSelectedProducts([]);

            if (addedIds.length > 0) {
                toast.success(`${addedIds.length} products added to cart!`);
            } else {
                toast.error("Unable to add selected products!");
            }

        } catch (error) {
            console.log("Multiple add to cart error:", error);
            toast.error("Something went wrong!");
        }
    };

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
        <div className="px-5 md:px-12 lg:px-[6.5%] py-10 text-[#300708] relative">

            <div className="flex justify-between items-center">
                <span>
                    <h1 className="font-['Fraunces'] text-3xl md:text-4xl mb-2">
                        My Wishlist
                    </h1>

                    <p className="text-gray-500 mb-8">
                        {wishlist.length} saved products
                    </p></span>
                {buttons && (
                    <div className="flex justify-end mb-10">
                        <button className="rounded-full px-5 py-1 bg-red-900 text-white text-lg h-fit "
                            onClick={() => { setmultipleSelects(true), setbuttons(false) }}>Select Multiple Products</button>
                    </div>
                )}
                {multipleSelects && (
                    <div className="flex flex-wrap items-center justify-end gap-4 mb-8">
                        <button
                            onClick={addSelectedToCart}
                            disabled={selectedProducts.length === 0}
                            className="bg-[#300708] text-white px-6 py-3 rounded-full disabled:opacity-40 hover:bg-[#800d19] transition"
                        >
                            Add Selected to Cart ({selectedProducts.length})
                        </button>

                        <label className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={
                                    wishlist.length > 0 &&
                                    selectedProducts.length === wishlist.length
                                }
                                onChange={handleSelectAll}
                                className="w-5 h-5 accent-[#800d19]"
                            />

                            <span className="text-sm">
                                Select All
                            </span>
                        </label>

                    </div>
                )}
            </div>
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
                <div className="">

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">

                        {wishlist.map((product) => (

                            <div key={product.productId} className="relative">
                                {multipleSelects && (
                                    <input
                                        type="checkbox"
                                        checked={selectedProducts.includes(product.productId)}
                                        onChange={() => handleSelectProduct(product.productId)}
                                        className="absolute rounded-full top-3 left-3 z-10 w-5 h-5 accent-[#800d19] cursor-pointer"
                                    />)}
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
                </div>

            )}

        </div>
    );
};

export default Wishlist;