import React, { useState, useEffect } from "react";
import similar from '../assets/similar-icon.svg'
import tryit from '../assets/tryit-icon.svg'
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
    Heart,
    Plus,
    ChevronDown,
    SlidersHorizontal,
    X,
} from "lucide-react";
import { Link } from "react-router-dom";
import Tryit from "./Tryit";


// Automatically import all earring images from your assets folder
const images = import.meta.glob(
    "../assets/products/earrings/*.{webp,png,jpg,jpeg}",
    {
        eager: true,
        import: "default",
    }
);

const productImages = Object.values(images);

const products = [
    {
        id: 1,
        name: "Contemporary Floral Alluring Gold Earrings",
        price: 28766,
        badge: "BESTSELLERS",
        img1: images["../assets/products/earrings/flower1.jpg"],
        img2: images["../assets/products/earrings/flower2.webp"]
    },
    {
        id: 2,
        name: "Structured Bar Diamond Hoop Earrings",
        price: 29589,
        stock: "Only 1 left!",
        img1: images["../assets/products/earrings/bar_hoops1.webp"],
        img2: images["../assets/products/earrings/bar_hoops2.webp"]
    },
    {
        id: 3,
        name: "Bloom Trail Gold Hoop Earrings",
        price: 38377,
        stock: "Only 1 left!",
        img1: images["../assets/products/earrings/hoops1.webp"],
        img2: images["../assets/products/earrings/hoops2.webp"]
    },
    {
        id: 4,
        name: "Traditional Gold Floral Earrings",
        price: 24599,
        img1: images["../assets/products/earrings/trails1.webp"],
        img2: images["../assets/products/earrings/trails2.webp"]
    },
    {
        id: 5,
        name: "Elegant Pearl Diamond Earrings",
        price: 32999,
        img1: images["../assets/products/earrings/floral1.webp"],
        img2: images["../assets/products/earrings/floral2.webp"]
    },
    {
        id: 6,
        name: "Modern Daily Wear Gold Earrings",
        price: 18999,
        img1: images["../assets/products/earrings/petal1.webp"],
        img2: images["../assets/products/earrings/petal2.webp"]
    },
];

const filterOptions = [
    "₹25,000 - ₹50,000",
    "Women",
    "Gold Jewellery",
    "22",
    "Modern Wear",
    "Wedding Special",
    "Traditional and Ethnic Wear",
];

const Earrings = () => {
    const userId = localStorage.getItem("userId");
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [showTryOn, setShowTryOn] = useState(false);
    const [selectedFilters, setSelectedFilters] = useState([]);
    const [showFilters, setShowFilters] = useState(false);
    const [showAllFilters, setShowAllFilters] = useState(true);
    const [sortBy, setSortBy] = useState("Best Matches");
    const [wishlist, setWishlist] = useState([]);

    useEffect(() => {
        const fetchWishlist = async () => {
            if (!userId) return;

            try {
                const response = await fetch(
                    `http://localhost:5000/api/wishlist/${userId}`
                );

                const data = await response.json();

                if (response.ok) {
                    setWishlist(data.wishlist.products || []);
                }
            } catch (error) {
                console.log("Wishlist fetch error:", error);
            }
        };

        fetchWishlist();
    }, [userId]);

    const toggleFilter = (filter) => {
        setSelectedFilters((prev) =>
            prev.includes(filter)
                ? prev.filter((item) => item !== filter)
                : [...prev, filter]
        );
    };

    const toggleWishlist = async (product) => {
        if (!userId) {
            alert("Please login first!");
            return;
        }

        const productId = `earrings-${product.id}`;

        const isWishlisted = wishlist.some(
            (item) => item.productId === productId
        );

        try {
            const response = await fetch(
                isWishlisted
                    ? `http://localhost:5000/api/wishlist/${userId}/${productId}`
                    : `http://localhost:5000/api/wishlist/${userId}`,
                {
                    method: isWishlisted ? "DELETE" : "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    ...(!isWishlisted && {
                        body: JSON.stringify({
                            product: {
                                productId: productId,
                                name: product.name,
                                price: product.price,
                                image: product.img1,
                                category: "Earrings"
                            }
                        })
                    })
                }
            );

            const data = await response.json();

            if (response.ok) {
                setWishlist(data.wishlist.products || []);
            } else {
                alert(data.message || "Wishlist update failed");
            }

        } catch (error) {
            console.log("Wishlist error:", error);
            alert("Unable to connect to server");
        }
    };
    const sortedProducts = [...products].sort((a, b) => {
        if (sortBy === "Price: Low to High") {
            return a.price - b.price;
        }
        if (sortBy === "Price: High to Low") {
            return b.price - a.price;
        }
        return a.id - b.id;
    });

    return (
        <>
            <div className="w-full bg-white text-[#300708]">

                {/* BREADCRUMB */}
                <div className="flex items-center gap-3 px-5 md:px-12 py-5 text-sm text-gray-500">
                    <span>Home</span>
                    <span className="text-lg">&gt;</span>
                    <span className="font-medium text-[#64151a]">Earrings</span>
                </div>

                {/* MAIN CONTENT */}
                <section className="bg-white rounded-t-[30px] shadow-[0_-5px_25px_rgba(0,0,0,0.04)] px-5 md:px-12 lg:px-[6.5%] pt-6 pb-16">

                    {/* HEADING */}
                    <div className="flex items-center gap-3 mb-8">
                        <h1 className="font-['Fraunces'] text-3xl md:text-4xl">
                            Earrings
                        </h1>
                        <span className="text-gray-600 text-base">
                            (13671 results)
                        </span>
                    </div>

                    {/* FILTER AND SORT SECTION */}
                    <div className="flex flex-col lg:flex-row gap-5 lg:gap-4 mb-7">

                        {/* FILTER BUTTON */}
                        <div className="shrink-0 lg:border-r lg:pr-5">
                            <button
                                onClick={() => setShowFilters(!showFilters)}
                                className="flex items-center justify-center gap-3 border border-gray-300 rounded-full px-6 py-3 hover:border-[#64151a] transition"
                            >
                                <SlidersHorizontal size={18} />
                                <span>Filter</span>
                                <ChevronDown
                                    size={16}
                                    className={`transition-transform ${showFilters ? "rotate-180" : ""
                                        }`}
                                />
                            </button>
                        </div>

                        {/* FILTER CHIPS */}
                        <div className="flex-1 flex flex-wrap items-center gap-2">

                            {(showAllFilters
                                ? filterOptions
                                : filterOptions.slice(0, 4)
                            ).map((filter) => (
                                <button
                                    key={filter}
                                    onClick={() => toggleFilter(filter)}
                                    className={`flex items-center gap-2 border rounded-full px-3 py-2 text-sm whitespace-nowrap transition ${selectedFilters.includes(filter)
                                        ? "border-[#64151a] bg-[#64151a]/5"
                                        : "border-gray-300 hover:border-[#64151a]"
                                        }`}
                                >
                                    {selectedFilters.includes(filter) ? (
                                        <X size={17} />
                                    ) : (
                                        <Plus
                                            size={18}
                                            className="rounded-full bg-[#f8e9e9] text-[#9b5555]"
                                        />
                                    )}
                                    {filter}
                                </button>
                            ))}

                            <button
                                onClick={() => setShowAllFilters(!showAllFilters)}
                                className="text-sm text-[#64151a] font-medium px-2"
                            >
                                {showAllFilters ? "-Show Less" : "+Show More"}
                            </button>
                        </div>

                        {/* SORT DROPDOWN */}
                        <div className="shrink-0 lg:ml-auto">
                            <div className="relative">
                                <select
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                    className="appearance-none w-full lg:w-auto border border-gray-300 rounded-full py-3 pl-5 pr-12 outline-none cursor-pointer bg-white"
                                >
                                    <option>Best Matches</option>
                                    <option>Price: Low to High</option>
                                    <option>Price: High to Low</option>
                                </select>

                                <ChevronDown
                                    size={17}
                                    className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none"
                                />
                            </div>
                        </div>
                    </div>

                    {/* FILTER PANEL */}
                    {showFilters && (
                        <div className="border border-gray-200 rounded-xl p-5 mb-8">
                            <div className="flex justify-between items-center mb-4">
                                <h2 className="text-xl font-medium">Filter Earrings</h2>
                                <button onClick={() => setShowFilters(false)}>
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="flex flex-wrap gap-3">
                                {["Gold", "Diamond", "Silver", "Pearl", "Women", "Daily Wear"].map(
                                    (item) => (
                                        <button
                                            key={item}
                                            onClick={() => toggleFilter(item)}
                                            className={`border rounded-full px-5 py-2 ${selectedFilters.includes(item)
                                                ? "bg-[#64151a] text-white"
                                                : "border-gray-300"
                                                }`}
                                        >
                                            {item}
                                        </button>
                                    )
                                )}
                            </div>

                            <button
                                onClick={() => setSelectedFilters([])}
                                className="mt-5 underline text-sm">
                                Clear All
                            </button>
                        </div>
                    )}

                    {/* PRODUCT GRID */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10">

                        {sortedProducts.map((product, index) => (
                            <div key={product.id} className="group min-w-0">

                                {/* PRODUCT IMAGE */}
                                <div className="relative w-full aspect-square overflow-hidden rounded-lg bg-gray-100">

                                    {product.img1 ? (

                                        <Link
                                            to={`/product-details/${product.id}`}
                                            state={{ product }}
                                            className="block border border-gray-200 h-full w-full rounded-2xl"
                                        >
                                            <div className="relative h-full w-full p-4 overflow-hidden hover:border-white hover:border-7">

                                                {/* First image */}
                                                <img
                                                    src={product.img1}
                                                    alt="Product"
                                                    className="absolute inset-0 z-10 h-full w-full object-cover"
                                                />


                                                {/* Second image */}

                                                <img
                                                    src={product.img2}
                                                    alt="Product alternate view"
                                                    className="absolute inset-0 z-20 h-full w-full object-cover translate-x-full transition-transform duration-700 ease-in-out group-hover:translate-x-0"
                                                />
                                                <div className='absolute z-30 hidden group-hover:flex h-12 w-45 border  border-gray-200 bottom-0 right-0 flex'>
                                                    <div className='w-[50%] h-full border border-gray-200 bg-white flex gap-2'>
                                                        <img src={similar} alt="" className='w-5 ms-2' />
                                                        <span className='mt-3 text-sm'>Similar</span>

                                                    </div>
                                                    <div
                                                        className='w-[50%] h-full border border-gray-200 bg-white float-end flex gap-2 items-center'
                                                        onClick={(e) => {
                                                            e.preventDefault();
                                                            e.stopPropagation();
                                                            setSelectedProduct(product);
                                                            setShowTryOn(true);
                                                        }}  >
                                                        <img src={tryit} alt="" className='w-5 ms-2' />

                                                        <button
                                                            type="button"

                                                            className="text-sm"
                                                        >
                                                            Try it
                                                        </button>
                                                    </div>
                                                </div>


                                            </div>
                                        </Link>
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-gray-400">
                                            Add product image
                                        </div>
                                    )}

                                    {/* BESTSELLER BADGE */}
                                    {/* {product.badge && (
                                        <div className="absolute top-0 left-0 bg-gradient-to-r from-[#64151a] to-[#d6a17b] text-white text-xs font-semibold px-4 py-2 rounded-br-xl">
                                            ✦ {product.badge}
                                        </div>
                                    )} */}

                                    {/* WISHLIST BUTTON */}
                                    <button
                                        type="button"
                                        onClick={() => toggleWishlist(product)}
                                        className="absolute top-4 right-4 z-20 hover:scale-110 transition-transform duration-300"
                                    >
                                        <Heart

                                            size={23}
                                            fill={
                                                wishlist.some(
                                                    (item) => item.productId === `earrings-${product.id}`
                                                ) ? "red" : "white"
                                            }
                                            stroke={
                                                wishlist.some(
                                                    (item) => item.productId === `earrings-${product.id}`
                                                ) ?  "red" : "#C4C4C4"
                                            }
                                            bord
                                            strokeWidth={1.5}
                                        />
                                    </button>
                                </div>

                                {/* PRODUCT DETAILS */}
                                < div className="pt-3" >
                                    <Link
                                        to={`/product-details/${product.id}`}
                                        state={{ product }}
                                    >
                                        <h3 className="font-['Fraunces'] text-lg md:text-xl text-black truncate hover:text-[#8b1e2d]">
                                            {product.name}
                                        </h3>
                                    </Link>
                                    <div className="flex items-center gap-4 mt-2">
                                        <span className="text-lg text-black">
                                            ₹ {product.price.toLocaleString("en-IN")}
                                        </span>

                                        {product.stock && (
                                            <span className="text-xs text-[#8b5555]">
                                                {product.stock}
                                            </span>
                                        )}
                                    </div>
                                </div>

                            </div>
                        ))}

                    </div >
                </section >
            </div >
            {showTryOn && selectedProduct && (
                <Tryit
                    onClose={() => setShowTryOn(false)}
                    product={{
                        name: selectedProduct.name,
                        image: selectedProduct.img1,
                    }}
                />
            )}
        </>
    )
}

export default Earrings
